import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// ⚠️ PENTING: Import dari /standalone
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonInput, IonButton, IonItem, IonLabel, IonToggle
} from '@ionic/angular/standalone';  // ← PERHATIKAN /standalone

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,  // ← TAMBAHKAN INI
  imports: [         // ← TAMBAHKAN INI
    CommonModule,
    FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonInput, IonButton, IonItem, IonLabel, IonToggle
  ]
})
export class HomePage {
  username = '';
  password = '';
  isFakeGPS = false; // Simulasi tombol tuyul

  constructor(
    private http: HttpClient,
    private toast: ToastController
  ) { }

  // 1. DEMO SQL INJECTION
  loginVulnerable() {
    const data = { username: this.username, password: this.password };

    this.http.post('http://localhost:3000/api/login-vulnerable', data).subscribe({
      next: (res: any) => this.showToast(res.message, 'warning'),
      error: (err) => this.showToast('Login Gagal', 'danger')
    });
  }

  // 2. DEMO SECURE LOGIN
  loginSecure() {
    const data = { username: this.username, password: this.password };

    this.http.post('http://localhost:3000/api/login-secure', data).subscribe({
      next: (res: any) => this.showToast(res.message, 'success'),
      error: (err) => this.showToast('Login Gagal', 'danger')
    });
  }

  // 3. DEMO FAKE GPS LOGGING
  kirimLokasi() {
    // Ceritanya kita mengambil data GPS asli
    const payload = {
      lat: -6.732023,
      lng: 108.552319,
      isMock: this.isFakeGPS // Data ini biasanya diambil dari plugin Geolocation
    };

    this.http.post('http://localhost:3000/api/absen-lokasi', payload).subscribe({
      next: (res: any) => this.showToast(res.message, 'primary'),
      error: (err) => this.showToast(err.error.message, 'danger') // Akan merah jika fake GPS aktif
    });
  }

  async showToast(msg: string, color: string) {
    const t = await this.toast.create({
      message: msg,
      duration: 2000,
      color: color
    });
    t.present();
  }
}