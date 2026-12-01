import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Customer } from '../models/customer';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private readonly API_URL: string = 'http://localhost:1337';

  constructor(private httpClient: HttpClient) {

  }
  getCustomers(): Observable<Customer[]> {
    const apiMethod: string = `${this.API_URL}/api/customers`;
    return this.httpClient.get<Customer[]>(apiMethod);
  }

  getCustomer(id: string): Observable<Customer | undefined> {
    const apiMethod: string = `${this.API_URL}/api/customers/${id}`;
    return this.httpClient.get<Customer>(apiMethod);
  }

  /**
   * Create a customer if valid
   * @param customer The customer to create
   * @returns result of customer creation
   */
  createCustomer(customer: Customer): Observable<Customer> {
    // TODO 6.1: replace the mock data with a POST to /api/customers
    // (the server creates the id, so the pseudo auto-increment below goes away)
    const apiMethod: string = `${this.API_URL}/api/customers`;
    return this.httpClient.post<Customer>(apiMethod, customer, this.httpOptions());
  }
  private httpOptions(): object {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      })
    }
  }

  /**
   * Customer update method
   * @param customer the Customer to update
   */
  public updateCustomer(customer: Customer): Observable<boolean> {
    // TODO 6.1: replace the mock data with a PATCH to /api/customers/:id
    const apiMethod: string = `${this.API_URL}/api/customers/${customer.id}`;
    return this.httpClient.patch<boolean>(apiMethod, customer, this.httpOptions());
  }

  /**
   * Delete a customer
   * @param id the customer Id to delete
   */
  public deleteCustomer(id: string): Observable<boolean> {
    
    const apiMethod: string = `${this.API_URL}/api/customers/${id}`;
    return this.httpClient.delete<boolean>(apiMethod);
  }
}
