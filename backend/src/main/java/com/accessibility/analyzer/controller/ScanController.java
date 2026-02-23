package com.accessibility.analyzer.controller;

import com.accessibility.analyzer.model.ScanResult;
import com.accessibility.analyzer.repository.ScanResultRepository;
import com.accessibility.analyzer.service.ScanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/scan")
public class ScanController {

    @Autowired
    private ScanService scanService;

    @PostMapping
    public ResponseEntity<ScanResult> saveScan(@RequestBody ScanResult scanResult) {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username = userDetails.getUsername();
        
        ScanResult saved = scanService.saveScanResult(scanResult, username);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/history")
    public ResponseEntity<List<ScanResult>> getHistory() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username = userDetails.getUsername();
        
        List<ScanResult> history = scanService.getUserScans(username);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ScanResult> getScan(@PathVariable Long id) {
        ScanResult result = scanService.getScanResult(id);
        if (result == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(result);
    }
}
