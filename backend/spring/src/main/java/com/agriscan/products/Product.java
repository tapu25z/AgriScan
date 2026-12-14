package com.agriscan.products;

import com.agriscan.users.User;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import jakarta.persistence.Version;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "seller_id", nullable = false)
    private User seller;

    @Column(nullable = false, length = 160)
    private String name;

    @Column(nullable = false, columnDefinition = "text")
    private String description;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal price;

    @Column(name = "original_price", precision = 14, scale = 2)
    private BigDecimal originalPrice;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    private ProductCategory category;

    @ElementCollection
    @jakarta.persistence.CollectionTable(name = "product_images", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "image_url", nullable = false, columnDefinition = "text")
    @OrderColumn(name = "position")
    private List<String> images = new ArrayList<>();

    @Column(nullable = false)
    private int stock = 0;

    @Column(nullable = false)
    private int sold = 0;

    @Column(nullable = false)
    private double rating = 0;

    @Column(length = 120)
    private String brand;

    @Column(name = "usage_instructions", columnDefinition = "text")
    private String usageInstructions;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ProductStatus status = ProductStatus.APPROVED;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    @Version
    private long version;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected Product() {}

    public Product(User seller, String name, String description, BigDecimal price,
                   BigDecimal originalPrice, ProductCategory category, List<String> images,
                   int stock, String brand, String usageInstructions) {
        this.seller = seller;
        this.name = name;
        this.description = description;
        this.price = price;
        this.originalPrice = originalPrice;
        this.category = category;
        this.images = images == null ? new ArrayList<>() : new ArrayList<>(images);
        this.stock = stock;
        this.brand = brand;
        this.usageInstructions = usageInstructions;
    }

    public UUID getId() { return id; }
    public User getSeller() { return seller; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public BigDecimal getPrice() { return price; }
    public BigDecimal getOriginalPrice() { return originalPrice; }
    public ProductCategory getCategory() { return category; }
    public List<String> getImages() { return images; }
    public int getStock() { return stock; }
    public int getSold() { return sold; }
    public double getRating() { return rating; }
    public String getBrand() { return brand; }
    public String getUsageInstructions() { return usageInstructions; }
    public ProductStatus getStatus() { return status; }
    public boolean isActive() { return active; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }

    public void update(String name, String description, BigDecimal price, BigDecimal originalPrice,
                       ProductCategory category, List<String> images, Integer stock,
                       String brand, String usageInstructions) {
        if (name != null) this.name = name;
        if (description != null) this.description = description;
        if (price != null) this.price = price;
        if (originalPrice != null) this.originalPrice = originalPrice;
        if (category != null) this.category = category;
        if (images != null) this.images = new ArrayList<>(images);
        if (stock != null) this.stock = stock;
        if (brand != null) this.brand = brand;
        if (usageInstructions != null) this.usageInstructions = usageInstructions;
    }

    public void deactivate() { this.active = false; }
    public void deductStock(int quantity) { this.stock -= quantity; this.sold += quantity; }
    public void restoreStock(int quantity) { this.stock += quantity; this.sold -= quantity; }
}
