package com.lavadero.carwash.service;

import com.lavadero.carwash.dto.service.WashServiceRequest;
import com.lavadero.carwash.dto.service.WashServiceResponse;
import com.lavadero.carwash.exception.ResourceNotFoundException;
import com.lavadero.carwash.model.WashService;
import com.lavadero.carwash.repository.WashServiceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class WashServiceService {

    private final WashServiceRepository washServiceRepository;
    private final WashServiceMapper washServiceMapper;

    public WashServiceService(WashServiceRepository washServiceRepository, WashServiceMapper washServiceMapper) {
        this.washServiceRepository = washServiceRepository;
        this.washServiceMapper = washServiceMapper;
    }

    public List<WashServiceResponse> getAll() {
        return washServiceRepository.findAll().stream().map(washServiceMapper::toResponse).toList();
    }

    public WashServiceResponse getById(Long id) {
        return washServiceMapper.toResponse(getEntity(id));
    }

    @Transactional
    public WashServiceResponse create(WashServiceRequest request) {
        WashService service = new WashService();
        apply(service, request);
        return washServiceMapper.toResponse(washServiceRepository.save(service));
    }

    @Transactional
    public WashServiceResponse update(Long id, WashServiceRequest request) {
        WashService service = getEntity(id);
        apply(service, request);
        return washServiceMapper.toResponse(washServiceRepository.save(service));
    }

    @Transactional
    public void delete(Long id) {
        washServiceRepository.delete(getEntity(id));
    }

    public WashService getEntity(Long id) {
        return washServiceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Servicio no encontrado"));
    }

    private void apply(WashService service, WashServiceRequest request) {
        service.setName(request.getName());
        service.setDescription(request.getDescription());
        service.setPrice(request.getPrice());
        service.setDurationMinutes(request.getDurationMinutes());
        service.setActive(request.getActive());
    }
}

