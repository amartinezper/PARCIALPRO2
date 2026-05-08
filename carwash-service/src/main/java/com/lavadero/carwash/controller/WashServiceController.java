package com.lavadero.carwash.controller;

import com.lavadero.carwash.dto.service.WashServiceRequest;
import com.lavadero.carwash.dto.service.WashServiceResponse;
import com.lavadero.carwash.service.WashServiceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class WashServiceController {

    private final WashServiceService washServiceService;

    public WashServiceController(WashServiceService washServiceService) {
        this.washServiceService = washServiceService;
    }

    @GetMapping
    public List<WashServiceResponse> getAll() {
        return washServiceService.getAll();
    }

    @GetMapping("/{id}")
    public WashServiceResponse getById(@PathVariable Long id) {
        return washServiceService.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    public WashServiceResponse create(@Valid @RequestBody WashServiceRequest request) {
        return washServiceService.create(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public WashServiceResponse update(@PathVariable Long id, @Valid @RequestBody WashServiceRequest request) {
        return washServiceService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) {
        washServiceService.delete(id);
    }
}

