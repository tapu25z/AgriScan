package com.agriscan.scan;

import com.agriscan.users.User;
import com.agriscan.users.UserRepository;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ScanService {
    private final ScanHistoryRepository histories;
    private final UserRepository users;
    private final RestClient aiClient;
    private final SupabaseStorageService imageStorage;
    private final Path uploadRoot;
    private final String publicBaseUrl;

    public ScanService(ScanHistoryRepository histories, UserRepository users, RestClient.Builder builder,
                       SupabaseStorageService imageStorage,
                       @Value("${app.ai-service-url}") String aiUrl,
                       @Value("${app.ai-service-api-key:}") String aiServiceApiKey,
                       @Value("${app.upload-dir}") String uploadDir,
                       @Value("${app.public-base-url}") String publicBaseUrl) {
        this.histories = histories; this.users = users;
        this.imageStorage = imageStorage;
        RestClient.Builder aiBuilder = builder.clone().baseUrl(aiUrl);
        if (aiServiceApiKey != null && !aiServiceApiKey.isBlank()) {
            aiBuilder.defaultHeader("X-AI-Service-Key", aiServiceApiKey.trim());
        }
        this.aiClient = aiBuilder.build();
        this.uploadRoot = Path.of(uploadDir).toAbsolutePath().normalize();
        this.publicBaseUrl = publicBaseUrl.replaceAll("/$", "");
    }

    @Transactional
    public Map<String, Object> analyze(UUID userId, MultipartFile image) {
        if (image.isEmpty() || image.getSize() > 10 * 1024 * 1024) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Ảnh phải có dung lượng nhỏ hơn 10 MB");
        }
        String original = image.getOriginalFilename() == null ? "image.jpg" : image.getOriginalFilename();
        String lowerOriginal = original.toLowerCase();
        String extension = lowerOriginal.endsWith(".png") ? ".png"
                : lowerOriginal.endsWith(".webp") ? ".webp" : ".jpg";
        String filename = UUID.randomUUID() + extension;
        try {
            String imageUrl;
            if (imageStorage.isEnabled()) {
                imageUrl = imageStorage.upload(filename, image.getBytes(),
                        MediaType.parseMediaType(image.getContentType() == null
                                ? MediaType.APPLICATION_OCTET_STREAM_VALUE : image.getContentType()));
            } else {
                Path directory = uploadRoot.resolve("scans");
                Files.createDirectories(directory);
                Files.copy(image.getInputStream(), directory.resolve(filename));
                imageUrl = publicBaseUrl + "/uploads/scans/" + filename;
            }
            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            body.add("file", new ByteArrayResource(image.getBytes()) {
                @Override public String getFilename() { return filename; }
            });
            @SuppressWarnings("unchecked")
            Map<String, Object> result = aiClient.post().uri("/predict")
                    .contentType(MediaType.MULTIPART_FORM_DATA).body(body).retrieve().body(Map.class);
            if (result == null || !Boolean.TRUE.equals(result.get("success"))) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                        result == null ? "AI service không trả kết quả" : String.valueOf(result.getOrDefault("error", "Không nhận diện được ảnh")));
            }
            User user = users.findById(userId)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Người dùng không tồn tại"));
            ScanHistory history = histories.save(new ScanHistory(user, imageUrl,
                    String.valueOf(result.get("yolo_label")), ((Number) result.getOrDefault("confidence", 0)).doubleValue()));
            return Map.of("scanHistoryId", history.getId().toString(), "imageUrl", imageUrl,
                    "status", "PROCESSING", "message", "Ảnh đang được hệ thống phân tích, kết quả sẽ cập nhật sau giây lát...");
        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (IOException | org.springframework.web.client.RestClientException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "Không thể lưu ảnh hoặc kết nối AI service", exception);
        }
    }

    @Transactional(readOnly = true)
    public Map<String, Object> status(UUID userId, String id) {
        ScanHistory scan = find(userId, id);
        Map<String, Object> disease = diseaseMap(scan.getLabel());
        return Map.of("status", "COMPLETED", "scanHistoryId", scan.getId().toString(), "imageUrl", scan.getImageUrl(),
                "predictions", List.of(Map.of("diseaseId", disease, "confidence", scan.getConfidence())), "topDisease", disease);
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> history(UUID userId) {
        return histories.findByUserIdOrderByScannedAtDesc(userId).stream().map(scan -> Map.of(
                "id", scan.getId().toString(), "imageUrl", scan.getImageUrl(),
                "topPrediction", Map.of("diseaseId", diseaseMap(scan.getLabel()), "confidence", scan.getConfidence()),
                "scannedAt", scan.getScannedAt())).toList();
    }

    @Transactional(readOnly = true)
    public Map<String, Object> detail(UUID userId, String id) {
        ScanHistory scan = find(userId, id);
        Map<String, Object> disease = diseaseMap(scan.getLabel());
        Map<String, Object> detail = new HashMap<>();
        detail.put("id", scan.getId().toString()); detail.put("userId", userId.toString());
        detail.put("imageUrl", scan.getImageUrl());
        detail.put("aiPredictions", List.of(Map.of("diseaseId", disease, "confidence", scan.getConfidence())));
        detail.put("isAccurate", scan.getAccurate()); detail.put("scannedAt", scan.getScannedAt());
        detail.put("createdAt", scan.getScannedAt()); detail.put("updatedAt", scan.getScannedAt());
        detail.put("predictionsWithDetails", List.of(Map.of("disease", disease, "confidence", scan.getConfidence())));
        return detail;
    }

    @Transactional
    public Map<String, Object> feedback(UUID userId, String id, boolean accurate) {
        find(userId, id).setAccurate(accurate);
        return Map.of("message", "Đã lưu đánh giá", "isAccurate", accurate);
    }

    public Map<String, Object> chat(String question, String label, String sessionId) {
        if (question == null || question.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Vui lòng nhập câu hỏi");
        }
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> result = aiClient.post().uri("/chat")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of("label", label == null || label.isBlank() ? "Cây trồng" : label,
                            "prompt", question))
                    .retrieve().body(Map.class);
            String answer = result == null ? "" : String.valueOf(result.getOrDefault("answer", ""));
            return Map.of("sessionId", sessionId == null || sessionId.isBlank() ? UUID.randomUUID().toString() : sessionId,
                    "question", question, "answer", answer, "status", "COMPLETED");
        } catch (org.springframework.web.client.RestClientException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Không thể kết nối AI service", exception);
        }
    }

    private ScanHistory find(UUID userId, String id) {
        UUID scanId;
        try { scanId = UUID.fromString(id); }
        catch (IllegalArgumentException exception) { throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "ID không hợp lệ"); }
        return histories.findByIdAndUserId(scanId, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy lịch sử quét này!"));
    }

    private Map<String, Object> diseaseMap(String label) {
        return Map.of("id", label, "name", label.replace("___", " ").replace('_', ' '), "pathogen", "",
                "type", "FUNGUS", "symptoms", List.of(), "treatments",
                Map.of("biological", List.of(), "chemical", List.of(), "preventive", List.of()));
    }
}
