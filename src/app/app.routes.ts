import { Routes } from '@angular/router';
import { Hero } from './component/hero/hero';
import { About } from './component/about/about';
import { Skills } from './component/skills/skills';
import { Projects } from './component/projects/projects';
import { Contact } from './component/contact/contact';

export const routes: Routes = [
    
    {path:'', redirectTo:'hero', pathMatch:'full'},
    // {path:'**', redirectTo:'home'},
    {path:'home', component:Hero},
    {path:'about', component:About},
    {path:'skills', component:Skills},
    {path:'projects', component:Projects},
    {path:'contact', component:Contact},
    
];
