package com.lavadero.carwash.repository;

import com.lavadero.carwash.model.WashService;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WashServiceRepository extends JpaRepository<WashService, Long> {
}

