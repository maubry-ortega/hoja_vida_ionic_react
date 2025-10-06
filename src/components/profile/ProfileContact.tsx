import React from 'react';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonItem, IonIcon, IonLabel } from '@ionic/react';
import { mailOutline, callOutline, logoLinkedin, logoGithub, locationOutline } from 'ionicons/icons';
import { ContactInfo } from '../../types/profile';

type Props = {
  contact: ContactInfo;
};

const ProfileContact: React.FC<Props> = ({ contact }) => {
  return (
    <IonCard className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-xl mt-4">
      <IonCardHeader>
        <IonCardTitle className="text-white font-bold">Contacto</IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <IonItem lines="none" className="bg-transparent">
          <IonIcon icon={mailOutline} slot="start" className="text-slate-400" />
          <IonLabel className="text-white">{contact.email}</IonLabel>
        </IonItem>
        <IonItem lines="none" className="bg-transparent">
          <IonIcon icon={callOutline} slot="start" className="text-slate-400" />
          <IonLabel className="text-white">{contact.phone}</IonLabel>
        </IonItem>
        <IonItem lines="none" className="bg-transparent" href={contact.linkedin} target="_blank">
          <IonIcon icon={logoLinkedin} slot="start" className="text-slate-400" />
          <IonLabel className="text-white">LinkedIn</IonLabel>
        </IonItem>
        <IonItem lines="none" className="bg-transparent" href={contact.github} target="_blank">
          <IonIcon icon={logoGithub} slot="start" className="text-slate-400" />
          <IonLabel className="text-white">GitHub</IonLabel>
        </IonItem>
        <IonItem lines="none" className="bg-transparent">
          <IonIcon icon={locationOutline} slot="start" className="text-slate-400" />
          <IonLabel className="text-white">{contact.location}</IonLabel>
        </IonItem>
      </IonCardContent>
    </IonCard>
  );
};

export default ProfileContact;
