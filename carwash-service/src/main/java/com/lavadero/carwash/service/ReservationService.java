package com.lavadero.carwash.service;

import com.lavadero.carwash.dto.reservation.ReservationRequest;
import com.lavadero.carwash.dto.reservation.ReservationResponse;
import com.lavadero.carwash.exception.BadRequestException;
import com.lavadero.carwash.exception.ResourceNotFoundException;
import com.lavadero.carwash.model.Reservation;
import com.lavadero.carwash.model.ReservationStatus;
import com.lavadero.carwash.model.Vehicle;
import com.lavadero.carwash.model.WashService;
import com.lavadero.carwash.repository.ReservationRepository;
import com.lavadero.carwash.security.JwtUserPrincipal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final ReservationMapper reservationMapper;
    private final VehicleService vehicleService;
    private final WashServiceService washServiceService;

    public ReservationService(ReservationRepository reservationRepository,
                              ReservationMapper reservationMapper,
                              VehicleService vehicleService,
                              WashServiceService washServiceService) {
        this.reservationRepository = reservationRepository;
        this.reservationMapper = reservationMapper;
        this.vehicleService = vehicleService;
        this.washServiceService = washServiceService;
    }

    public List<ReservationResponse> getAll(JwtUserPrincipal principal) {
        List<Reservation> reservations = principal.isAdmin()
                ? reservationRepository.findAll()
                : reservationRepository.findByUserId(principal.getUserId());
        return reservations.stream().map(reservationMapper::toResponse).toList();
    }

    public ReservationResponse getById(Long id, JwtUserPrincipal principal) {
        return reservationMapper.toResponse(validateOwnership(getEntity(id), principal));
    }

    @Transactional
    public ReservationResponse create(ReservationRequest request, JwtUserPrincipal principal) {
        Vehicle vehicle = vehicleService.getEntity(request.getVehicleId());
        validateVehicleOwnership(vehicle, principal);
        WashService washService = washServiceService.getEntity(request.getWashServiceId());

        Reservation reservation = new Reservation();
        reservation.setVehicle(vehicle);
        reservation.setWashService(washService);
        reservation.setReservationDate(request.getReservationDate());
        reservation.setNotes(request.getNotes());
        reservation.setUserId(principal.isAdmin() && request.getUserId() != null ? request.getUserId() : vehicle.getUserId());
        reservation.setUserEmail(principal.isAdmin() && request.getUserEmail() != null ? request.getUserEmail() : vehicle.getOwnerEmail());
        reservation.setStatus(request.getStatus() != null && principal.isAdmin() ? request.getStatus() : ReservationStatus.PENDIENTE);

        return reservationMapper.toResponse(reservationRepository.save(reservation));
    }

    @Transactional
    public ReservationResponse update(Long id, ReservationRequest request, JwtUserPrincipal principal) {
        Reservation reservation = validateOwnership(getEntity(id), principal);
        Vehicle vehicle = vehicleService.getEntity(request.getVehicleId());
        validateVehicleOwnership(vehicle, principal);
        WashService washService = washServiceService.getEntity(request.getWashServiceId());

        reservation.setVehicle(vehicle);
        reservation.setWashService(washService);
        reservation.setReservationDate(request.getReservationDate());
        reservation.setNotes(request.getNotes());

        if (principal.isAdmin()) {
            reservation.setStatus(request.getStatus() != null ? request.getStatus() : reservation.getStatus());
            if (request.getUserId() != null) {
                reservation.setUserId(request.getUserId());
            }
            if (request.getUserEmail() != null && !request.getUserEmail().isBlank()) {
                reservation.setUserEmail(request.getUserEmail());
            }
        } else {
            if (request.getStatus() != null && request.getStatus() != ReservationStatus.CANCELADA) {
                throw new BadRequestException("Como usuario solo puedes cancelar tus reservas");
            }
            if (request.getStatus() == ReservationStatus.CANCELADA) {
                reservation.setStatus(ReservationStatus.CANCELADA);
            }
        }

        return reservationMapper.toResponse(reservationRepository.save(reservation));
    }

    @Transactional
    public void delete(Long id, JwtUserPrincipal principal) {
        reservationRepository.delete(validateOwnership(getEntity(id), principal));
    }

    public Reservation getEntity(Long id) {
        return reservationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reserva no encontrada"));
    }

    private Reservation validateOwnership(Reservation reservation, JwtUserPrincipal principal) {
        if (!principal.isAdmin() && !reservation.getUserId().equals(principal.getUserId())) {
            throw new BadRequestException("Solo puedes gestionar tus propias reservas");
        }
        return reservation;
    }

    private void validateVehicleOwnership(Vehicle vehicle, JwtUserPrincipal principal) {
        if (!principal.isAdmin() && !vehicle.getUserId().equals(principal.getUserId())) {
            throw new BadRequestException("Solo puedes reservar sobre tus propios vehiculos");
        }
    }
}

