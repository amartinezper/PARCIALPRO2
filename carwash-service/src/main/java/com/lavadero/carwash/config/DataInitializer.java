package com.lavadero.carwash.config;

import com.lavadero.carwash.model.WashService;
import com.lavadero.carwash.repository.WashServiceRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final WashServiceRepository washServiceRepository;

    public DataInitializer(WashServiceRepository washServiceRepository) {
        this.washServiceRepository = washServiceRepository;
    }

    @Override
    public void run(String... args) {
        List<SeedService> services = List.of(
                new SeedService("Lavado basico", "Lavado exterior rapido y secado.", new BigDecimal("20.00"), 30),
                new SeedService("Lavado premium", "Lavado completo con brillo y detallado.", new BigDecimal("45.00"), 60),
                new SeedService("Lavado de motor", "Limpieza especializada del compartimiento del motor.", new BigDecimal("35.00"), 45),
                new SeedService("Polichado", "Polichado para recuperar brillo de pintura.", new BigDecimal("55.00"), 90),
                new SeedService("Aspirado interno", "Limpieza interna con aspirado profundo.", new BigDecimal("18.00"), 25)
        );

        for (SeedService seed : services) {
            boolean exists = washServiceRepository.findAll().stream()
                    .anyMatch(service -> service.getName().equalsIgnoreCase(seed.name()));
            if (!exists) {
                WashService washService = new WashService();
                washService.setName(seed.name());
                washService.setDescription(seed.description());
                washService.setPrice(seed.price());
                washService.setDurationMinutes(seed.durationMinutes());
                washService.setActive(true);
                washServiceRepository.save(washService);
            }
        }
    }

    private record SeedService(String name, String description, BigDecimal price, Integer durationMinutes) {
    }
}

