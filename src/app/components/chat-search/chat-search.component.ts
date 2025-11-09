import { Component, OnInit } from '@angular/core';

interface Chat {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  unreadCount: number;
  avatar?: string;
}

@Component({
  selector: 'app-chat-search',
  templateUrl: './chat-search.component.html',
  styleUrl: './chat-search.component.scss'
})
export class ChatSearchComponent implements OnInit {
  searchQuery: string = '';
  chats: Chat[] = [];
  filteredChats: Chat[] = [];
  selectedChat: Chat | null = null;

  constructor() {}

  ngOnInit(): void {
    this.loadChats();
  }

  loadChats(): void {
    // Example chat data
    this.chats = [
      {
        id: '1',
        title: 'General Discussion',
        lastMessage: 'Hello everyone! How are you?',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        unreadCount: 2
      },
      {
        id: '2',
        title: 'Technical Support',
        lastMessage: 'Thank you for your help with the issue',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        unreadCount: 0
      },
      {
        id: '3',
        title: 'Development Team',
        lastMessage: 'The new feature is ready',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
        unreadCount: 5
      },
      {
        id: '4',
        title: 'Wellness Group',
        lastMessage: 'Let\'s share our meditation experiences',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
        unreadCount: 0
      }
    ];
    this.filteredChats = [...this.chats];
  }

  searchChats(): void {
    if (!this.searchQuery.trim()) {
      this.filteredChats = [...this.chats];
      return;
    }

    const query = this.searchQuery.toLowerCase();
    this.filteredChats = this.chats.filter(chat =>
      chat.title.toLowerCase().includes(query) ||
      chat.lastMessage.toLowerCase().includes(query)
    );
  }

  selectChat(chat: Chat): void {
    this.selectedChat = chat;
    // Mark as read
    chat.unreadCount = 0;
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `${minutes} min`;
    } else if (hours < 24) {
      return `${hours}h`;
    } else {
      return `${days}d`;
    }
  }
}
