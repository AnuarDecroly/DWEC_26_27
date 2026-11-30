import { Component, inject, signal } from '@angular/core';
import { SeriesService } from '../../services/series.service';
import { Iseries } from '../../interfaces/iseries.interface';
import { SeriesCard } from '../../components/series-card/series-card';

@Component({
    imports: [SeriesCard],
    selector: 'app-series-list',
    styleUrl: './series-list.css',
    templateUrl: './series-list.html',
})
export class SeriesList {
    seriesService = inject(SeriesService);
}
