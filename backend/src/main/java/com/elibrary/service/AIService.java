package com.elibrary.service;

import org.springframework.ai.chat.model.ChatModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AIService {

    private final ChatModel chatModel;

    @Autowired
    public AIService(ChatModel chatModel) {
        this.chatModel = chatModel;
    }

    public String processText(String text, String command, String targetLanguage) {
        String promptText = "";

        switch (command.toLowerCase()) {
            case "summarize":
                promptText = "Summarize the following text:\n" + text;
                break;
            case "translate":
                promptText = "Translate the following text to " + targetLanguage + ":\n" + text;
                break;
            case "explain":
                promptText = "Explain the meaning of the following text:\n" + text;
                break;
            default:
                promptText = "Process the following text:\n" + text;
        }

        return chatModel.call(promptText);
    }
}
