import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import NewsletterComponent from './newsletter.component';
import { NewsletterService } from '../service/newsletter.service';
import { Newsletter, NewsletterContent } from '../newsletter.interface';

describe('NewsletterComponent', () => {
  let component: NewsletterComponent;
  let fixture: ComponentFixture<NewsletterComponent>;
  let newsletterServiceSpy: jasmine.SpyObj<NewsletterService>;

  const mockNewsletter: Newsletter = {
    id: '1',
    title: 'Test Newsletter',
    timestamp: '13-12-2026',
    description: ['Intro paragraph 1', 'Intro paragraph 2'],
    rating: [],
    entries: [
      {
        type: NewsletterContent.GAME,
        title: 'Monomoon',
        metadata: 'Vibes: 10',
        description: 'A puzzle game',
        image: 'games/monomoon.webp'
      },
      {
        type: NewsletterContent.STITCH,
        title: '',
        metadata: '',
        description: 'Cross stitch description',
        image: 'stitch/pattern.png'
      }
    ]
  };

  beforeEach(() => {
    newsletterServiceSpy = jasmine.createSpyObj('NewsletterService', ['getNewsletterByTimestamp']);
    newsletterServiceSpy.getNewsletterByTimestamp.and.returnValue(of(null));

    TestBed.configureTestingModule({
      imports: [NewsletterComponent],
      providers: [
        provideRouter([]),
        { provide: NewsletterService, useValue: newsletterServiceSpy }
      ]
    });
    fixture = TestBed.createComponent(NewsletterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should format entry title correctly in getEntryTitle', () => {
    expect(component.getEntryTitle(mockNewsletter.entries[0])).toBe('Game Review: Monomoon');
    expect(component.getEntryTitle(mockNewsletter.entries[1])).toBe('New Cross Stitch');
  });

  it('should generate grouped TOC sections correctly in getTocSections', () => {
    const sections = component.getTocSections(mockNewsletter.entries);
    expect(sections.length).toBe(2);
    expect(sections[0].type).toBe(NewsletterContent.GAME);
    expect(sections[0].sectionTitle).toBe('Game Reviews');
    expect(sections[0].items).toEqual([{ index: 0, title: 'Monomoon' }]);
    expect(sections[1].type).toBe(NewsletterContent.STITCH);
    expect(sections[1].sectionTitle).toBe('New Cross Stitches');
    expect(sections[1].items).toEqual([{ index: 1, title: 'New Cross Stitch' }]);
  });

  it('should return empty array if entries are empty or undefined in getTocSections', () => {
    expect(component.getTocSections(undefined)).toEqual([]);
    expect(component.getTocSections([])).toEqual([]);
  });

  it('should scroll to entry element on scrollToEntry', () => {
    const event = jasmine.createSpyObj('MouseEvent', ['preventDefault']);
    const mockElement = jasmine.createSpyObj('HTMLElement', ['scrollIntoView']);
    spyOn(document, 'getElementById').and.returnValue(mockElement);

    component.scrollToEntry(event, 'entry-0');

    expect(event.preventDefault).toHaveBeenCalled();
    expect(document.getElementById).toHaveBeenCalledWith('entry-0');
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  });
});
