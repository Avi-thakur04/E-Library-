package com.elibrary.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "librarians")
public class Librarian {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private User user;

    private String status; // e.g., "ACTIVE", "PENDING"
}
