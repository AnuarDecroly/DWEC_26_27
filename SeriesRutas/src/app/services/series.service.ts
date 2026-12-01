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
    insertSerie(serie: Iseries) : void {
        if (!this.arrSeries().includes(serie) && serie != null) {
            serie.id = this.id;
            serie._id = crypto.randomUUID();
            this.arrSeries.update(lista => [...lista, serie]);
            this.id++;
        }
    }

    //metodo para actualizar
    updateSerie(serie: Iseries) : void {
        let i = this.arrSeries().findIndex(s => s.id == serie.id);
        serie._id = this.arrSeries()[i]._id;

        this.arrSeries.update(lista => [...lista.filter(s => s._id !== serie._id), serie]);

    }
    

    //metodo para obtener serie por _id
    getSerieById(_id: string): Iseries | undefined {
        return this.arrSeries().find(s => s._id === _id);
    }

    //Filtros
    getSeriesByFilters(filtro: any): Iseries[] {
        if (filtro.name == "" && filtro.category == "") {
            return this.arrSeries();
        }
        return this.arrSeries().filter(s => s.channel === filtro.channel
            && s.rating >= filtro.raiting
        );
    }




}



