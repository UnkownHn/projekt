import { Component, OnInit, inject } from '@angular/core';
import { IonApp, IonRouterOutlet, Platform } from '@ionic/angular';
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  private platform = inject(Platform);

  ngOnInit() {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(async () => {
      try {
        // Nastaví tmavý styl stavové lišty (světlé hodiny a ikony)
        await StatusBar.setStyle({ style: Style.Dark });
        
        // Nastaví barvu pozadí lišty tak, aby ladila s designem aplikace (#121212)
        await StatusBar.setBackgroundColor({ color: '#121212' });
      } catch (e) {
        console.log('StatusBar plugin not supported in browser.');
      }
    });
  }
}