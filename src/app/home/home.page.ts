import { Component } from '@angular/core';
import { ITunes } from '../services/i-tunes';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  results: any[] = [];
  searchTerm: string = '';
  audio: HTMLAudioElement | null = null;
  filterType: string = 'song';

  artistInfo: any = null;

  constructor(private itunesService: ITunes) {}

  searchMusic() {
    if (!this.searchTerm.trim()) return;

    this.itunesService
      .getMusic(this.searchTerm.trim(), this.filterType)
      .subscribe(res => {
        this.results = res.results;
      });
  }

  playPreview(url: string) {
    if (!url) return;

    if (this.audio) {
      this.audio.pause();
    }

    this.audio = new Audio(url);
    this.audio.play();
  }

  pausePreview() {
    if (this.audio) {
      this.audio.pause();
    }
  }

  openAppleMusic(url: string) {
    if (!url) return;
    window.open(url, '_blank');
  }

  getAlbumInfo(item: any) {
    const url = `https://itunes.apple.com/lookup?id=${item.collectionId}`;
    return fetch(url).then(res => res.json());
  }

  getArtistInfo(artistId: number | undefined) {
    if (!artistId) return;

    const url = `https://itunes.apple.com/lookup?id=${artistId}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        this.artistInfo = data.results[0];
      });
  }

  getArtistInfoByName(name: string) {
    if (!name) return;

    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(name)}&entity=musicArtist&limit=1`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        this.artistInfo = data.results[0];
      });
  }
}