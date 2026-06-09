import { TestBed } from '@angular/core/testing';

import { ITunes } from './i-tunes';

describe('ITunes', () => {
  let service: ITunes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ITunes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
