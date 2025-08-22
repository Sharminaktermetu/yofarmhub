import { SHOW_ALERT, HIDE_ALERT } from '../action/alertActions';
const initialState = {
    isOpen: false,
    title: '',
    description: '',
    confirmLabel: 'Continue',
    cancelLabel: 'Cancel',
    alertType: 'default'
};

export const alertReducer = (state = initialState, action: { type: string; payload?: unknown }) => {
    switch (action.type) {
        case SHOW_ALERT:
            return { ...state, ...(typeof action.payload === 'object' && action.payload !== null ? action.payload : {}), isOpen: true };
        case HIDE_ALERT:
            return { ...initialState };
        default:
            return state;
    }
};
