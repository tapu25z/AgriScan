package com.agriscan.scan;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class SupabaseStorageService {
    private final String supabaseUrl;
    private final String bucket;
    private final RestClient client;

    public SupabaseStorageService(
            RestClient.Builder builder,
            @Value("${app.supabase-url:}") String supabaseUrl,
            @Value("${app.supabase-service-role-key:}") String serviceRoleKey,
            @Value("${app.supabase-storage-bucket:plant-images}") String bucket) {
        this.supabaseUrl = supabaseUrl == null ? "" : supabaseUrl.replaceAll("/$", "");
        this.bucket = bucket;
        String key = serviceRoleKey == null ? "" : serviceRoleKey.trim();
        this.client = key.isBlank() || this.supabaseUrl.isBlank()
                ? null
                : builder.clone()
                        .baseUrl(this.supabaseUrl + "/storage/v1")
                        .defaultHeader("apikey", key)
                        .defaultHeader("Authorization", "Bearer " + key)
                        .build();
    }

    public boolean isEnabled() {
        return client != null;
    }

    public String upload(String filename, byte[] bytes, MediaType mediaType) {
        String objectPath = "scans/" + filename;
        client.post()
                .uri("/object/" + bucket + "/" + objectPath)
                .header("x-upsert", "false")
                .contentType(mediaType == null ? MediaType.APPLICATION_OCTET_STREAM : mediaType)
                .body(bytes)
                .retrieve()
                .toBodilessEntity();

        return supabaseUrl + "/storage/v1/object/public/" + bucket + "/" + objectPath;
    }
}
