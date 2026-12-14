package com.agriscan.orders;

import com.agriscan.products.Product;
import com.agriscan.products.ProductRepository;
import com.agriscan.products.ProductService;
import com.agriscan.products.ProductStatus;
import com.agriscan.users.User;
import com.agriscan.users.UserRepository;
import java.math.BigDecimal;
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
public class OrderService {
    private final OrderRepository orders;
    private final ProductRepository products;
    private final UserRepository users;

    public OrderService(OrderRepository orders, ProductRepository products, UserRepository users) {
        this.orders = orders;
        this.products = products;
        this.users = users;
    }

    @Transactional
    public Map<String, Object> create(UUID buyerId, CreateOrderPayload payload) {
        User buyer = users.findById(buyerId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Người dùng không tồn tại"));
        UUID sellerId = ProductService.parseId(payload.sellerId());
        User seller = users.findById(sellerId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Người bán không tồn tại"));

        BigDecimal total = BigDecimal.ZERO;
        Order order = new Order(buyer, seller, total, payload.shippingAddress(), payload.phoneNumber(), payload.paymentMethod());
        for (CreateOrderPayload.Item requested : payload.items()) {
            Product product = products.findByIdForUpdate(ProductService.parseId(requested.productId()))
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Sản phẩm không tồn tại hoặc đã ngừng bán!"));
            if (!product.isActive() || product.getStatus() != ProductStatus.APPROVED) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Sản phẩm không tồn tại hoặc đã ngừng bán!");
            }
            if (!product.getSeller().getId().equals(sellerId)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Sản phẩm không thuộc gian hàng này!");
            }
            if (product.getStock() < requested.quantity()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Sản phẩm " + product.getName() + " chỉ còn " + product.getStock() + " sản phẩm!");
            }
            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(requested.quantity()));
            total = total.add(lineTotal);
            order.addItem(new OrderItem(product, requested.quantity(), product.getPrice()));
            product.deductStock(requested.quantity());
        }
        order.setTotalAmount(total);
        Order saved = orders.save(order);
        return toMap(saved);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> buyerOrders(UUID buyerId, int page, int limit) {
        return page(orders.findByBuyerIdOrderByCreatedAtDesc(buyerId, pageRequest(page, limit)));
    }

    @Transactional(readOnly = true)
    public Map<String, Object> sellerOrders(UUID sellerId, int page, int limit) {
        return page(orders.findBySellerIdOrderByCreatedAtDesc(sellerId, pageRequest(page, limit)));
    }

    @Transactional
    public Map<String, Object> updateStatus(String id, UUID actorId, String role, UpdateOrderPayload payload) {
        Order order = orders.findById(ProductService.parseId(id))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy hóa đơn này!"));
        boolean seller = order.getSeller().getId().equals(actorId);
        boolean buyer = order.getBuyer().getId().equals(actorId);
        boolean admin = "ADMIN".equals(role);
        if (!seller && !buyer && !admin) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Bạn không có quyền thao tác trên đơn hàng này!");
        }
        if (buyer && !seller && !admin && (payload.status() != OrderStatus.CANCELLED || order.getOrderStatus() != OrderStatus.PENDING)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Người mua chỉ có thể hủy đơn hàng đang chờ xử lý!");
        }
        if (payload.status() == OrderStatus.CANCELLED && order.getOrderStatus() != OrderStatus.CANCELLED) {
            order.getItems().forEach(item -> products.findByIdForUpdate(item.getProduct().getId())
                    .ifPresent(product -> product.restoreStock(item.getQuantity())));
            order.setCancelReason(payload.cancelReason() == null ? "Đơn hàng đã bị hủy" : payload.cancelReason());
        }
        order.setOrderStatus(payload.status());
        if (payload.status() == OrderStatus.DELIVERED && order.getPaymentMethod() == PaymentMethod.COD) {
            order.setPaymentStatus(PaymentStatus.PAID);
        }
        return Map.of("message", "Đã cập nhật trạng thái đơn hàng thành " + payload.status());
    }

    private PageRequest pageRequest(int page, int limit) {
        return PageRequest.of(Math.max(page - 1, 0), Math.min(Math.max(limit, 1), 100),
                Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    private Map<String, Object> page(Page<Order> result) {
        return Map.of("data", result.getContent().stream().map(this::toMap).toList(),
                "pagination", Map.of("total", result.getTotalElements(), "page", result.getNumber() + 1,
                        "limit", result.getSize(), "totalPages", result.getTotalPages()));
    }

    private Map<String, Object> toMap(Order order) {
        Map<String, Object> map = new HashMap<>();
        map.put("_id", order.getId().toString());
        map.put("buyerId", userMap(order.getBuyer()));
        map.put("sellerId", userMap(order.getSeller()));
        map.put("items", order.getItems().stream().map(item -> Map.of(
                "productId", productMap(item.getProduct()),
                "quantity", item.getQuantity(),
                "priceAtPurchase", item.getPriceAtPurchase())).toList());
        map.put("totalAmount", order.getTotalAmount());
        map.put("shippingAddress", order.getShippingAddress());
        map.put("phoneNumber", order.getPhoneNumber());
        map.put("orderStatus", order.getOrderStatus());
        map.put("paymentMethod", order.getPaymentMethod());
        map.put("paymentStatus", order.getPaymentStatus());
        map.put("cancelReason", order.getCancelReason());
        map.put("createdAt", order.getCreatedAt());
        map.put("updatedAt", order.getUpdatedAt());
        return map;
    }

    private Map<String, Object> userMap(User user) {
        return Map.of("_id", user.getId().toString(), "fullName", user.getFullName(), "email", user.getEmail());
    }

    private Map<String, Object> productMap(Product product) {
        return Map.of("_id", product.getId().toString(), "name", product.getName(),
                "images", product.getImages(), "price", product.getPrice());
    }
}
