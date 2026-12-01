import { Routes } from '@angular/router';
import { ListConf } from './list-conf/list-conf';
import { ProfileUser } from './profile-user/profile-user';
import { NotificationList } from './notification-list/notification-list';
import { FriendsList } from './friends-list/friends-list';
import { ErrorPage } from './error-page/error-page';

export const routes: Routes = [
  { path: 'list-conf', component: ListConf },
  { path: 'profile', component: ProfileUser },
  { path: 'notifications', component: NotificationList },
  { path: 'friends', component: FriendsList },
  { path: 'conflist', redirectTo: '/list-conf', pathMatch: 'full' },
  { path: '', redirectTo: '/list-conf', pathMatch: 'full' },
  { path: '**', component: ErrorPage },
];
