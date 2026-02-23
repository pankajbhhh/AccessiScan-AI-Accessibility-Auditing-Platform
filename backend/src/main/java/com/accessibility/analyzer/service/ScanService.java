package com.accessibility.analyzer.service;

import com.accessibility.analyzer.model.ScanResult;
import com.accessibility.analyzer.model.User;
import com.accessibility.analyzer.model.Violation;
import com.accessibility.analyzer.repository.ScanResultRepository;
import com.accessibility.analyzer.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ScanService {

    @Autowired
    private ScanResultRepository scanResultRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public ScanResult saveScanResult(ScanResult scanResult, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        scanResult.setUser(user);
        
        // Link violations to parent
        if (scanResult.getViolations() != null) {
            for (Violation v : scanResult.getViolations()) {
                v.setScanResult(scanResult);
            }
        }
        
        return scanResultRepository.save(scanResult);
    }

    public List<ScanResult> getUserScans(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return scanResultRepository.findByUserIdOrderByScanDateDesc(user.getId());
    }

    public ScanResult getScanResult(Long id) {
        return scanResultRepository.findById(id).orElse(null);
    }
}
