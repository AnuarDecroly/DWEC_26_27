import { Service, signal } from '@angular/core';
import { Iseries } from '../interfaces/iseries.interface';

@Service()
export class SeriesService {

    private arrSeries = signal<Iseries[]>([]);
    private id: number;

    constructor() {
        this.id = 19;

        fetch("https://peticiones.online/api/series")
            .then(response => response.json())
            .then(datos => {
                this.arrSeries.set(datos as Iseries[]);
            });
    }

    getAllSeries(): Iseries[] {
        return this.arrSeries();
    }


    deleteByTitle(title: string) {
        // let list = this.arrSeries().filter(serie => serie.title !== title);
        // this.arrSeries.set(list);
        this.arrSeries.update(lista => lista.filter(serie => serie.title !== title));
    }

    //metodos para insertar

    //metodo para actualizar

    //metodo para obtener serie por _id




}



