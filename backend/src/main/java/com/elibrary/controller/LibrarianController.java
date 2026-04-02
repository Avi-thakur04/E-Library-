package com.elibrary.controller;

import com.elibrary.model.Librarian;
import com.elibrary.service.LibrarianService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/librarians")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class LibrarianController {

    private final LibrarianService librarianService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Librarian> getAllLibrarians() {
        return librarianService.getAllLibrarians();
    }

    @PostMapping("/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createLibrarian(@PathVariable Long userId) {
        Librarian librarian = librarianService.createLibrarian(userId);
        return ResponseEntity.ok(librarian);
    }
}
