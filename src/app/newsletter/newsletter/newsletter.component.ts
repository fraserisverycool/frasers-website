import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgClass, NgOptimizedImage } from '@angular/common';
import {ActivatedRoute, RouterLink} from "@angular/router";
import { catchError, filter, map, of, switchMap } from 'rxjs';
import {Entry, Newsletter} from "../newsletter.interface";
import {ImageUrlPipe} from "../../utils/pipes/image-url.pipe";
import {NewsletterService} from "../service/newsletter.service";
import {getNewsletterContentClass, getNewsletterContentName, getNewsletterSectionName} from "../newsletter.config";

export interface TocSection {
  type: string;
  sectionTitle: string;
  items: { index: number; title: string }[];
}

@Component({
    selector: 'app-newsletter',
    imports: [NgClass, NgOptimizedImage, RouterLink, ImageUrlPipe],
    templateUrl: './newsletter.component.html',
    styleUrls: ['./newsletter.component.css'],
    host: { 'class': 'brown-background' }
})
export default class NewsletterComponent {
  private route = inject(ActivatedRoute);
  private newsletterService = inject(NewsletterService);

  readonly newsletter = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('timestamp')),
      filter((timestamp): timestamp is string => !!timestamp),
      switchMap(timestamp => this.newsletterService.getNewsletterByTimestamp(timestamp)),
      catchError(err => {
        console.error('Failed to load newsletter:', err);
        return of(null);
      })
    ),
    { initialValue: null as Newsletter | null }
  );

  getClass(entry: Entry): string {
    return getNewsletterContentClass(entry.type);
  }

  getName(type: string): string {
    return getNewsletterContentName(type);
  }

  getEntryTitle(entry: Entry): string {
    const typeName = this.getName(entry.type);
    return entry.title ? `${typeName}: ${entry.title}` : typeName;
  }

  getTocSections(entries: Entry[] | undefined): TocSection[] {
    if (!entries || entries.length === 0) {
      return [];
    }
    const sectionsMap = new Map<string, TocSection>();
    entries.forEach((entry, index) => {
      const type = entry.type;
      if (!sectionsMap.has(type)) {
        sectionsMap.set(type, {
          type,
          sectionTitle: getNewsletterSectionName(type),
          items: []
        });
      }
      const itemTitle = entry.title || this.getName(type);
      sectionsMap.get(type)!.items.push({ index, title: itemTitle });
    });
    return Array.from(sectionsMap.values());
  }

  scrollToEntry(event: Event, id: string): void {
    event.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
