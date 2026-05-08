package com.lavadero.auth.service;

import com.lavadero.auth.dto.user.UserRequest;
import com.lavadero.auth.dto.user.UserResponse;
import com.lavadero.auth.exception.BadRequestException;
import com.lavadero.auth.exception.ResourceNotFoundException;
import com.lavadero.auth.model.User;
import com.lavadero.auth.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.Principal;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, UserMapper userMapper) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.userMapper = userMapper;
    }

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream().map(userMapper::toResponse).toList();
    }

    public UserResponse getUserById(Long id, Principal principal) {
        User requester = getByEmail(principal.getName());
        if (!isAdmin(requester) && !requester.getId().equals(id)) {
            throw new BadRequestException("Solo puedes consultar tu propio usuario");
        }
        return userMapper.toResponse(getEntityById(id));
    }

    @Transactional
    public UserResponse updateUser(Long id, UserRequest request, Principal principal) {
        User requester = getByEmail(principal.getName());
        if (!isAdmin(requester) && !requester.getId().equals(id)) {
            throw new BadRequestException("Solo puedes actualizar tu propio usuario");
        }

        User user = getEntityById(id);
        if (!user.getEmail().equals(request.getEmail()) && userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("El correo ya esta registrado");
        }

        if (!isAdmin(requester)) {
            request.setRole(user.getRole());
            request.setActive(user.isActive());
        }

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());
        user.setActive(request.getActive());
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        return userMapper.toResponse(userRepository.save(user));
    }

    @Transactional
    public void deleteUser(Long id, Principal principal) {
        User requester = getByEmail(principal.getName());
        if (!isAdmin(requester) && !requester.getId().equals(id)) {
            throw new BadRequestException("Solo puedes eliminar tu propio usuario");
        }
        userRepository.delete(getEntityById(id));
    }

    public User getByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
    }

    public User getEntityById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
    }

    private boolean isAdmin(User user) {
        return user.getRole().name().equals("ADMIN");
    }
}

