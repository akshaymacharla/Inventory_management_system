package com.secureinventory.system.controller;

import com.secureinventory.system.entity.Officer;
import com.secureinventory.system.repository.OfficerRepository;
import com.secureinventory.system.service.AuditLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/officers")
public class OfficerController {

    @Autowired
    private OfficerRepository officerRepository;

    @Autowired
    private AuditLogService auditLogService;

    @PostMapping
    public ResponseEntity<Officer> addOfficer(@RequestBody Officer officer) {
        Officer saved = officerRepository.save(officer);
        auditLogService.log("OFFICER_ADD",
                "Added officer: " + officer.getName() + " with badge: " + officer.getBadgeNumber());
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<Officer>> getAllOfficers() {
        return ResponseEntity.ok(officerRepository.findAll());
    }
}
