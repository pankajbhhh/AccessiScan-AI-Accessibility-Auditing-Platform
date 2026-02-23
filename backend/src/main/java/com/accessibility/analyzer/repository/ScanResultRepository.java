package com.accessibility.analyzer.repository;

import com.accessibility.analyzer.model.ScanResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ScanResultRepository extends JpaRepository<ScanResult, Long> {
    List<ScanResult> findByUserIdOrderByScanDateDesc(Long userId);
}
