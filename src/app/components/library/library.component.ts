import { Component, OnInit } from '@angular/core';

interface LibraryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'article' | 'video' | 'audio' | 'book' | 'course';
  duration?: number;
  author?: string;
  thumbnail?: string;
  dateAdded: Date;
  isFavorite: boolean;
}

@Component({
  selector: 'app-library',
  templateUrl: './library.component.html',
  styleUrl: './library.component.scss'
})
export class LibraryComponent implements OnInit {
  libraryItems: LibraryItem[] = [];
  filteredItems: LibraryItem[] = [];
  searchQuery: string = '';
  selectedCategory: string = 'all';
  categories: string[] = ['all', 'articles', 'videos', 'audio', 'books', 'courses'];

  constructor() {}

  ngOnInit(): void {
    this.loadLibraryItems();
  }

  loadLibraryItems(): void {
    // Example library data
    this.libraryItems = [
      {
        id: '1',
        title: 'Meditation Guide for Beginners',
        description: 'Learn the basics of meditation and how to start your daily practice.',
        category: 'articles',
        type: 'article',
        author: 'Dr. Sarah Martin',
        dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
        isFavorite: true
      },
      {
        id: '2',
        title: 'Deep Breathing Techniques',
        description: '15-minute video on breathing techniques to reduce stress.',
        category: 'videos',
        type: 'video',
        duration: 15,
        dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
        isFavorite: false
      },
      {
        id: '3',
        title: 'Nature Sounds - Tropical Forest',
        description: 'Relaxing audio with tropical forest sounds for meditation.',
        category: 'audio',
        type: 'audio',
        duration: 60,
        dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
        isFavorite: true
      },
      {
        id: '4',
        title: 'The Power of Now',
        description: 'Book on mindfulness and the practice of presence.',
        category: 'books',
        type: 'book',
        author: 'Eckhart Tolle',
        dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
        isFavorite: false
      },
      {
        id: '5',
        title: 'Complete Stress Management Course',
        description: '8-week online course on stress and anxiety management.',
        category: 'courses',
        type: 'course',
        duration: 480,
        dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14),
        isFavorite: true
      },
      {
        id: '6',
        title: 'Yoga Nidra - Deep Relaxation',
        description: 'Guided yoga nidra session for restorative sleep.',
        category: 'audio',
        type: 'audio',
        duration: 30,
        dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
        isFavorite: false
      }
    ];
    this.filteredItems = [...this.libraryItems];
  }

  searchItems(): void {
    this.applyFilters();
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.libraryItems];

    // Filter by category
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === this.selectedCategory);
    }

    // Filter by search
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.author && item.author.toLowerCase().includes(query))
      );
    }

    this.filteredItems = filtered;
  }

  toggleFavorite(item: LibraryItem): void {
    item.isFavorite = !item.isFavorite;
  }

  getTypeIcon(type: string): string {
    const icons: Record<string, string> = {
      'article': 'article',
      'video': 'video',
      'audio': 'audio',
      'book': 'book',
      'course': 'course'
    };
    return icons[type] || 'file';
  }

  getTypeColor(type: string): string {
    const colors: Record<string, string> = {
      'article': '#3b82f6',
      'video': '#ef4444',
      'audio': '#10b981',
      'book': '#f59e0b',
      'course': '#9333ea'
    };
    return colors[type] || '#64748b';
  }

  formatDuration(minutes: number): string {
    if (minutes < 60) {
      return `${minutes} min`;
    } else {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
    }
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);

    if (days === 0) {
      return "Today";
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return `${days} days ago`;
    } else if (days < 30) {
      const weeks = Math.floor(days / 7);
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else {
      const months = Math.floor(days / 30);
      return `${months} month${months > 1 ? 's' : ''} ago`;
    }
  }
}
