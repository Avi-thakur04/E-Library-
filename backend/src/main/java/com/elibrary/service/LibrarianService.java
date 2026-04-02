package com.elibrary.service;

import com.elibrary.model.Librarian;
import com.elibrary.model.User;
import com.elibrary.model.Role;
import com.elibrary.repository.LibrarianRepository;
import com.elibrary.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LibrarianService {

    private final LibrarianRepository librarianRepository;
    private final UserRepository userRepository;

    public List<Librarian> getAllLibrarians() {
        return librarianRepository.findAll();
    }

    public Librarian createLibrarian(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Ensure user has Librarian role or update it
        if (user.getRole() != Role.LIBRARIAN) {
            user.setRole(Role.LIBRARIAN);
            userRepository.save(user);
        }

        Librarian librarian = new Librarian();
        librarian.setUser(user);
        librarian.setStatus("ACTIVE");
        return librarianRepository.save(librarian);
    }
}
