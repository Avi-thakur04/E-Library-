package com.elibrary.repository;

import com.elibrary.model.UserBookHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UserBookHistoryRepository extends JpaRepository<UserBookHistory, Long> {
    List<UserBookHistory> findByUserId(Long userId);
}
