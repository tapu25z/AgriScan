package com.agriscan.orders;

import com.agriscan.users.User;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

@Entity
@Table(name = "orders")
public class Order {
    @Id @GeneratedValue
    private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "buyer_id", nullable = false)
    private User buyer;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "seller_id", nullable = false)
    private User seller;
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();
    @Column(name = "total_amount", nullable = false, precision = 14, scale = 2)
    private BigDecimal totalAmount;
    @Column(name = "shipping_address", nullable = false, columnDefinition = "text")
    private String shippingAddress;
    @Column(name = "phone_number", nullable = false, length = 32)
    private String phoneNumber;
    @Enumerated(EnumType.STRING)
    @Column(name = "order_status", nullable = false, length = 20)
    private OrderStatus orderStatus = OrderStatus.PENDING;
    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method", nullable = false, length = 24)
    private PaymentMethod paymentMethod;
    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status", nullable = false, length = 20)
    private PaymentStatus paymentStatus = PaymentStatus.UNPAID;
    @Column(name = "cancel_reason", columnDefinition = "text")
    private String cancelReason;
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected Order() {}
    public Order(User buyer, User seller, BigDecimal totalAmount, String shippingAddress,
                 String phoneNumber, PaymentMethod paymentMethod) {
        this.buyer = buyer; this.seller = seller; this.totalAmount = totalAmount;
        this.shippingAddress = shippingAddress; this.phoneNumber = phoneNumber;
        this.paymentMethod = paymentMethod;
    }
    public void addItem(OrderItem item) { items.add(item); item.setOrder(this); }
    public UUID getId() { return id; }
    public User getBuyer() { return buyer; }
    public User getSeller() { return seller; }
    public List<OrderItem> getItems() { return items; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public String getShippingAddress() { return shippingAddress; }
    public String getPhoneNumber() { return phoneNumber; }
    public OrderStatus getOrderStatus() { return orderStatus; }
    public PaymentMethod getPaymentMethod() { return paymentMethod; }
    public PaymentStatus getPaymentStatus() { return paymentStatus; }
    public String getCancelReason() { return cancelReason; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setOrderStatus(OrderStatus value) { orderStatus = value; }
    public void setTotalAmount(BigDecimal value) { totalAmount = value; }
    public void setPaymentStatus(PaymentStatus value) { paymentStatus = value; }
    public void setCancelReason(String value) { cancelReason = value; }
}
