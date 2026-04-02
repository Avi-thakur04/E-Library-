package com.elibrary.dto;

import lombok.Data;

@Data
public class CommentRequest {
    private Long userId; // For now, explicit. Later extract from Token.
    private String content;
}
