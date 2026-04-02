package com.elibrary.repository;

import com.elibrary.model.Favorites;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FavoritesRepository extends JpaRepository<Favorites, Favorites.FavoritesId> {
    List<Favorites> findByUserId(Long userId);
}
