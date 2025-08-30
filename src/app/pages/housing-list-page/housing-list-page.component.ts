import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-housing-list-page',
  templateUrl: './housing-list-page.component.html',
  styleUrls: ['./housing-list-page.component.css'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HousingListPageComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
