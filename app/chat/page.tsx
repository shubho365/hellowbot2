"use client";

import { Fragment, useState } from "react";
import { useChat } from "@ai-sdk/react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import { Response } from "@/components/ai-elements/response";
import { Loader } from "@/components/ai-elements/loader";
import { AudioRecorderButton } from "@/components/ai-elements/audio-recorder-button";

export default function hellowbot() {
  const [input, setInput] = useState("");
  const {messages, sendMessage, status } = useChat();

  const handleSubmit = (message: PromptInputMessage) => {
    if(!message.text) return;
    sendMessage({ text: message.text });
    setInput("");
  };

  const handleAudioTranscription = (text: string) => {
    // Set the input with the translated text
    setInput(text);
  };
   
  return (
    <div className="max-w-4xl mx-auto p-6 relative size-full h-[calc(100vh-4rem)]">
      <div className="flex flex-col h-full">
        <Conversation className="h-full">
          <ConversationContent>
            {
                messages.map((message) => (
                    <div key={message.id}>
                        {message.parts.map((part, i) => {
                            switch(part.type) {
                                case "text":
                                    return (
                                        <Fragment key={`${message.id}-${i}`}>
                                        <Message from ={message.role}>
                                            <MessageContent>
                                                <Response>
                                                    {part.text}
                                                    
                                                </Response>
                                            </MessageContent>
                                            </Message> 
                                    </Fragment>
                                    );
                                default:
                                    return null;
                            } 
                        })}
                    </div>
                ))}
            {(status === "submitted" || status === "streaming") && <Loader />}

          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <PromptInput onSubmit={handleSubmit} className="mt-4">
          <PromptInputBody>
            <PromptInputTextarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </PromptInputBody>
          <PromptInputFooter>
            <PromptInputTools>
              <AudioRecorderButton 
                onTranscriptionComplete={handleAudioTranscription}
                disabled={status === "submitted" || status === "streaming"}
              />
            </PromptInputTools>
            <PromptInputSubmit />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
