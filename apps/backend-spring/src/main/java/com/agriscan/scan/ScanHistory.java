package com.agriscan.scan;

import com.agriscan.users.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "scan_history")
public class ScanHistory {
    @Id @GeneratedValue private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false) private User user;
    @Column(name = "image_url", nullable = false, columnDefinition = "text") private String imageUrl;
    @Column(nullable = false, length = 240) private String label;
    @Column(nullable = false) private double confidence;
    @Column(name = "is_accurate") private Boolean accurate;
    @CreationTimestamp
    @Column(name = "scanned_at", nullable = false, updatable = false) private Instant scannedAt;

    protected ScanHistory() {}
    public ScanHistory(User user, String imageUrl, String label, double confidence) {
        this.user = user; this.imageUrl = imageUrl; this.label = label; this.confidence = confidence;
    }
    public UUID getId() { return id; }
    public String getImageUrl() { return imageUrl; }
    public String getLabel() { return label; }
    public double getConfidence() { return confidence; }
    public Boolean getAccurate() { return accurate; }
    public Instant getScannedAt() { return scannedAt; }
    public void setAccurate(Boolean value) { accurate = value; }
}
