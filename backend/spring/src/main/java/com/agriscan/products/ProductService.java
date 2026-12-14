package com.agriscan.products;

import com.agriscan.users.User;
import com.agriscan.users.UserRepository;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ProductService {
    private final ProductRepository products;
    private final UserRepository users;

    public ProductService(ProductRepository products, UserRepository users) {
        this.products = products;
        this.users = users;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> list(String search, String category, String sellerId, int page, int limit) {
        int safePage = Math.max(page, 1);
        int safeLimit = Math.min(Math.max(limit, 1), 100);
        ProductCategory parsedCategory = category == null || category.isBlank()
                ? null : parseCategory(category);
        UUID parsedSeller = sellerId == null || sellerId.isBlank() ? null : parseId(sellerId);
        Page<Product> result = products.search(blankToNull(search), parsedCategory, parsedSeller,
                PageRequest.of(safePage - 1, safeLimit, Sort.by(Sort.Direction.DESC, "createdAt")));
        return Map.of(
                "data", result.getContent().stream().map(this::toMap).toList(),
                "pagination", Map.of("total", result.getTotalElements(), "page", safePage,
                        "limit", safeLimit, "totalPages", result.getTotalPages()));
    }

    @Transactional(readOnly = true)
    public Map<String, Object> get(String id) {
        Product product = products.findActiveById(parseId(id))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy sản phẩm này!"));
        return toMap(product);
    }

    @Transactional
    public Map<String, Object> create(UUID sellerId, ProductPayload payload) {
        User seller = users.findById(sellerId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Người dùng không tồn tại"));
        Product product = new Product(seller, payload.name(), payload.description(), payload.price(),
                payload.originalPrice(), payload.category(), payload.images(),
                payload.stock() == null ? 0 : payload.stock(), payload.brand(), payload.usageInstructions());
        return toMap(products.save(product));
    }

    @Transactional
    public Map<String, Object> update(String id, UUID actorId, String role, ProductPayload payload) {
        Product product = products.findById(parseId(id))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sản phẩm không tồn tại!"));
        requireOwnerOrAdmin(product, actorId, role);
        product.update(payload.name(), payload.description(), payload.price(), payload.originalPrice(),
                payload.category(), payload.images(), payload.stock(), payload.brand(), payload.usageInstructions());
        return toMap(product);
    }

    @Transactional
    public Map<String, Object> delete(String id, UUID actorId, String role) {
        Product product = products.findById(parseId(id))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sản phẩm không tồn tại!"));
        requireOwnerOrAdmin(product, actorId, role);
        product.deactivate();
        return Map.of("message", "Đã ngừng kinh doanh sản phẩm này!");
    }

    private void requireOwnerOrAdmin(Product product, UUID actorId, String role) {
        if (!product.getSeller().getId().equals(actorId) && !"ADMIN".equals(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Bạn không có quyền thao tác sản phẩm này!");
        }
    }

    private Map<String, Object> toMap(Product product) {
        Map<String, Object> seller = Map.of("_id", product.getSeller().getId().toString(),
                "fullName", product.getSeller().getFullName(), "email", product.getSeller().getEmail());
        Map<String, Object> map = new HashMap<>();
        map.put("_id", product.getId().toString());
        map.put("sellerId", seller);
        map.put("name", product.getName());
        map.put("description", product.getDescription());
        map.put("price", product.getPrice());
        map.put("originalPrice", product.getOriginalPrice());
        map.put("category", product.getCategory());
        map.put("images", product.getImages());
        map.put("stock", product.getStock());
        map.put("sold", product.getSold());
        map.put("rating", product.getRating());
        map.put("brand", product.getBrand());
        map.put("usageInstructions", product.getUsageInstructions());
        map.put("status", product.getStatus());
        map.put("isActive", product.isActive());
        map.put("createdAt", product.getCreatedAt());
        map.put("updatedAt", product.getUpdatedAt());
        return map;
    }

    private ProductCategory parseCategory(String category) {
        try { return ProductCategory.valueOf(category.toUpperCase()); }
        catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Danh mục sản phẩm không hợp lệ");
        }
    }

    public static UUID parseId(String id) {
        try { return UUID.fromString(id); }
        catch (RuntimeException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "ID không hợp lệ");
        }
    }

    private String blankToNull(String value) { return value == null || value.isBlank() ? null : value.trim(); }
}
