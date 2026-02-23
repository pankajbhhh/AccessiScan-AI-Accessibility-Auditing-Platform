package com.accessibility.analyzer.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "violations")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Violation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String violationId;
    private String description;
    @Column(length = 1000)
    private String help;
    @Column(length = 1000)
    private String helpUrl;
    private String impact; // critical, serious, moderate, minor

    @Column(columnDefinition = "TEXT")
    private String html; // The html snippet causing the issue

    @Column(columnDefinition = "TEXT")
    private String target; // selector

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "scan_result_id")
    private ScanResult scanResult;
}
