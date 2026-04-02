package com.elibrary.controller;

import com.elibrary.dto.CommentRequest;
import com.elibrary.model.Comment;
import com.elibrary.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CommentController {

    private final CommentService commentService;

    @GetMapping("/book/{bookId}")
    public List<Comment> getCommentsByBook(@PathVariable Long bookId) {
        return commentService.getCommentsByBookId(bookId);
    }

    @PostMapping("/book/{bookId}")
    public ResponseEntity<?> addComment(
            @PathVariable Long bookId,
            @RequestBody CommentRequest request) { // Need DTO

        // Assuming userId comes from request or security context for now passed in DTO
        // In prod, extract from Principle
        return ResponseEntity.ok(commentService.addComment(bookId, request.getUserId(), request.getContent()));
    }
}
