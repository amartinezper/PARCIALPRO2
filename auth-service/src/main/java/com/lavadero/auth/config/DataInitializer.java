package com.lavadero.auth.config;

import com.lavadero.auth.model.Role;
import com.lavadero.auth.model.User;
import com.lavadero.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        createUserIfNotExists("Administrador", "admin@lavadero.com", "admin123", Role.ADMIN);
        createUserIfNotExists("Usuario Demo", "user@lavadero.com", "user123", Role.USER);
    }

    private void createUserIfNotExists(String fullName, String email, String password, Role role) {
        if (userRepository.existsByEmail(email)) {
            return;
        }

        User user = new User();
        user.setFullName(fullName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(role);
        user.setActive(true);
        userRepository.save(user);
    }
}

