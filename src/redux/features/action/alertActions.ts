export const SHOW_ALERT = 'SHOW_ALERT';
export const HIDE_ALERT = 'HIDE_ALERT';
// define action types ShowAlertPayload
export type AlertActionTypes = typeof SHOW_ALERT | typeof HIDE_ALERT;

export interface ShowAlertPayload {
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    alertType?: 'default' | 'error' | 'success';
}

export const showAlert = ({
    title,
    description,
    confirmLabel = 'Yes',
    cancelLabel = 'No',
    alertType = 'default'
}: ShowAlertPayload) => ({
    type: SHOW_ALERT,
    payload: { title, description, confirmLabel, cancelLabel, alertType }
});

export const hideAlert = () => ({
    type: HIDE_ALERT
});
