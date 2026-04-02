package com.elibrary.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Data
@NoArgsConstructor
@Entity
@Table(name = "favorites")
public class Favorites {

    @EmbeddedId
    private FavoritesId id = new FavoritesId();

    @ManyToOne
    @MapsId("userId")
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @MapsId("bookId")
    @JoinColumn(name = "book_id")
    private Book book;

    @Embeddable
    @Data
    public static class FavoritesId implements Serializable {
        private Long userId;
        private Long bookId;
    }
}
