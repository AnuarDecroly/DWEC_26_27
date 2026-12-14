import { inject, Service, signal } from '@angular/core';
import { Iseries } from '../interfaces/iseries.interface';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, lastValueFrom, Observable } from 'rxjs';

@Service()
export class SeriesService {

    private httpClient = inject(HttpClient);
    private baseUrl: string = 'https://peticiones.online/api/series';


        getAllProducts(page: number) {
            return this.httpClient.get<Iseries[]>(`${this.baseUrl}?page=${page}`);
        //?page=2
    }


    getAllSeries(): Observable<Iseries[]> {
        return this.httpClient.get<Iseries[]>(this.baseUrl); //Observable
    }

    getAllSeriesPromise(): Promise<Iseries[]>{
        //Conversion de Observable a promesa
        return lastValueFrom(this.httpClient.get<Iseries[]>(this.baseUrl));
    }


    //metodo para obtener serie por _id
    getSerieById(_id: string) : Observable<Iseries> {
        return this.httpClient.get<Iseries>(this.baseUrl + '/' + _id); //`${this.baseUrl}/${_id}`
    }


    getSerieByIdPromise(_id: string) : Promise<Iseries>{
        return lastValueFrom(this.httpClient.get<Iseries>(this.baseUrl + '/' + _id));
    }

    //metodos para insertar
    insertSerie(serie: Iseries) : Observable<Iseries> {
        return this.httpClient.post<Iseries>(this.baseUrl, serie);

    }

    //Para hacer que no se mande el campo _id en el JSON, el backend se encarga de el
    insertSerieN(s: Omit<Iseries, '_id'>) {
        return this.httpClient.post<Iseries>(this.baseUrl, s);
    }

    //metodo para actualizar
    updateSerie(serie: Iseries) {
        return this.httpClient.put<Iseries>(this.baseUrl + '/' + serie._id, serie);
    }

    deleteSerie(serie: Iseries) {
       return this.httpClient.delete<Iseries>(this.baseUrl + '/' + serie._id,);
    }

    deleteByTitle(serie: string) {
        
    }
    







}



