import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewChecked
} from '@angular/core';

interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
  options?: string[];
}

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements AfterViewChecked {

  @ViewChild('chatBody') chatBody!: ElementRef;

  isOpen = false;
  messages: ChatMessage[] = [];

  private shouldScroll = false;

  constructor() {
    this.resetChat();
  }

  ngAfterViewChecked(): void {
    if (this.isOpen && this.shouldScroll && this.chatBody) {
      const element = this.chatBody.nativeElement;
      element.scrollTop = element.scrollHeight;
      this.shouldScroll = false;
    }
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
    this.shouldScroll = true;
  }

  resetChat(): void {
    this.messages = [{
      sender: 'bot',
      text: 'Hello! Welcome to our Real Estate Property Management Platform. Aapki main kya help kar sakti hoon?',
      options: [
        'Property Details',
        'Available Properties',
        'Property Price',
        'Owner Information',
        'Contact Us'
      ]
    }];

    this.shouldScroll = true;
  }

  selectOption(option: string): void {
    this.messages.push({
      sender: 'user',
      text: option
    });

    switch (option) {
      case 'Property Details':
        this.addBotMessage(
          'Sure! Aap kis type ki property dekhna chahenge?',
          ['Apartment', 'Villa', 'Commercial', 'Residential', 'Main Menu']
        );
        break;

      case 'Available Properties':
        this.addBotMessage(
          'Aap available properties kis category mein dekhna chahenge?',
          ['Apartment', 'Villa', 'Commercial', 'Residential', 'Main Menu']
        );
        break;

      case 'Property Price':
        this.addBotMessage(
          'Aap kis price range ki property dekhna chahenge?',
          ['Below ₹50 Lakhs', '₹50 Lakhs - ₹1 Crore', 'Above ₹1 Crore', 'Main Menu']
        );
        break;

      case 'Owner Information':
        this.addBotMessage(
          'Aap owner information ke baare mein kya jaanna chahenge?',
          ['Registered Owners', 'Owner Properties', 'Main Menu']
        );
        break;

      case 'Contact Us':
        this.addBotMessage(
          'Thank you for your interest! Please contact our property management team for further assistance.',
          ['Main Menu']
        );
        break;

      case 'Main Menu':
        this.resetChat();
        break;

      default:
        this.handleSubOption(option);
        break;
    }

    this.shouldScroll = true;
  }

  private handleSubOption(option: string): void {
    const responses: { [key: string]: string } = {
      'Apartment': 'You selected Apartment properties. We can help you explore apartment listings.',
      'Villa': 'You selected Villa properties. We can help you explore villa listings.',
      'Commercial': 'You selected Commercial properties. We can help you explore commercial listings.',
      'Residential': 'You selected Residential properties. We can help you explore residential listings.',
      'Below ₹50 Lakhs': 'You selected properties below ₹50 Lakhs.',
      '₹50 Lakhs - ₹1 Crore': 'You selected properties between ₹50 Lakhs and ₹1 Crore.',
      'Above ₹1 Crore': 'You selected properties above ₹1 Crore.',
      'Registered Owners': 'Our platform currently has registered property owners.',
      'Owner Properties': 'You can explore properties associated with registered owners.'
    };

    this.addBotMessage(
      responses[option] || 'Please select an option from the menu.',
      ['Main Menu']
    );
  }

  private addBotMessage(text: string, options: string[]): void {
    this.messages.push({
      sender: 'bot',
      text,
      options
    });
  }
}
