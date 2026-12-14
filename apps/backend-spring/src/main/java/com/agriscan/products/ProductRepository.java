package com.agriscan.products;

import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProductRepository extends JpaRepository<Product, UUID> {
    @EntityGraph(attributePaths = "seller")
    @Query("select p from Product p where p.active = true and p.status = 'APPROVED' " +
           "and (:category is null or p.category = :category) and (:sellerId is null or p.seller.id = :sellerId) " +
           "and (:search is null or lower(p.name) like lower(concat('%', :search, '%')) or lower(coalesce(p.brand, '')) like lower(concat('%', :search, '%')))" )
    Page<Product> search(@Param("search") String search, @Param("category") ProductCategory category,
                         @Param("sellerId") UUID sellerId, Pageable pageable);

    @EntityGraph(attributePaths = "seller")
    @Query("select p from Product p where p.id = :id and p.active = true")
    Optional<Product> findActiveById(@Param("id") UUID id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Product p where p.id = :id")
    Optional<Product> findByIdForUpdate(@Param("id") UUID id);

    List<Product> findBySellerId(UUID sellerId);
}
