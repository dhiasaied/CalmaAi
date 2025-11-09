import { Component, OnInit } from '@angular/core';

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  period: string;
  description: string;
  isNew?: boolean;
  isCurrent?: boolean;
  buttonText: string;
  buttonDisabled?: boolean;
  features: PricingFeature[];
  footerNote?: string;
}

interface PricingFeature {
  text: string;
  icon: string;
  available: boolean;
}

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent implements OnInit {
  selectedTab: 'individual' | 'business' = 'individual';
  currentPlan: string = 'gratuit';

  plans: PricingPlan[] = [];

  constructor() {}

  ngOnInit(): void {
    this.loadPlans();
  }

  loadPlans(): void {
    this.plans = [
      {
        id: 'gratuit',
        name: 'Free',
        price: 0,
        currency: 'USD',
        period: 'month',
        description: 'Smart features for everyday tasks',
        isCurrent: true,
        buttonText: 'Your current plan',
        buttonDisabled: true,
        features: [
          { text: 'Access to GPT-5', icon: 'lightning', available: true },
          { text: 'Limited file uploads', icon: 'upload', available: true },
          { text: 'Slower and limited image generation', icon: 'camera', available: true },
          { text: 'Limited memory and context usage', icon: 'document', available: true },
          { text: 'Limited deep search access', icon: 'research', available: true }
        ],
        footerNote: 'Have an existing plan? See help on'
      },
      {
        id: 'go',
        name: 'Go',
        price: 5,
        currency: 'USD',
        period: 'month',
        description: 'Extended access to popular features',
        isNew: true,
        buttonText: 'Upgrade to CalmaAI Go',
        features: [
          { text: 'Extended access to GPT-5', icon: 'lightning', available: true },
          { text: 'Extended limits for messages and uploads', icon: 'upload', available: true },
          { text: 'Extended and faster image generation', icon: 'camera', available: true },
          { text: 'Extended memory and context usage', icon: 'document', available: true },
          { text: 'Limited deep search access', icon: 'research', available: true },
          { text: 'Projects, tasks, custom GPTs', icon: 'people', available: true }
        ],
        footerNote: 'Available only in certain regions. Some limits'
      },
      {
        id: 'plus',
        name: 'Plus',
        price: 20,
        currency: 'USD',
        period: 'month',
        description: 'Extended access to smarter models',
        buttonText: 'Get Plus',
        features: [
          { text: 'GPT-5 with advanced reasoning', icon: 'lightning', available: true },
          { text: 'Extended limits for messages and uploads', icon: 'upload', available: true },
          { text: 'Extended and faster image generation', icon: 'camera', available: true },
          { text: 'Extended memory and context usage', icon: 'document', available: true },
          { text: 'Extended deep search and agent mode', icon: 'research', available: true },
          { text: 'Projects, tasks, custom GPTs', icon: 'people', available: true },
          { text: 'Sora video generation', icon: 'video', available: true },
          { text: 'Codex Agent', icon: 'clock', available: true }
        ]
      },
      {
        id: 'pro',
        name: 'Pro',
        price: 200,
        currency: 'USD',
        period: 'month',
        description: 'Full access to the best of CalmaAI',
        buttonText: 'Get CalmaAI Pro',
        features: [
          { text: 'GPT-5 with pro reasoning', icon: 'lightning', available: true },
          { text: 'Unlimited messages and uploads', icon: 'upload', available: true },
          { text: 'Faster and unlimited image generation', icon: 'camera', available: true },
          { text: 'Maximum memory and context usage', icon: 'document', available: true },
          { text: 'Maximum access to deep search and agent mode', icon: 'research', available: true },
          { text: 'Extended access to projects, tasks and custom GPTs', icon: 'people', available: true },
          { text: 'Extended access to Sora video generation', icon: 'video', available: true },
          { text: 'Extended access to Codex Agent', icon: 'clock', available: true },
          { text: 'Early access to new features', icon: 'bell', available: true }
        ],
        footerNote: 'Unlimited subject to safety guardrails. Learn'
      }
    ];
  }

  selectTab(tab: 'individual' | 'business'): void {
    this.selectedTab = tab;
  }

  selectPlan(planId: string): void {
    if (planId === this.currentPlan) {
      return;
    }
    // Logic to change plan
    console.log('Changing plan to:', planId);
  }

  getFeatureIcon(icon: string): string {
    return icon;
  }
}
