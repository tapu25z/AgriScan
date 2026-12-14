package com.agriscan.scan;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ScanHistoryRepository extends JpaRepository<ScanHistory, UUID> {
    List<ScanHistory> findByUserIdOrderByScannedAtDesc(UUID userId);
    Optional<ScanHistory> findByIdAndUserId(UUID id, UUID userId);
}
