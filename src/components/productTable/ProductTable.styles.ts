export const gridThemeStyles = `
    .ag-theme-alpine {
        --ag-foreground-color: rgba(0, 0, 0, 0.87);
        --ag-header-font-size: 16px;
        --ag-header-background-color: #ffffff;
        --ag-header-foreground-color: #B2B3B9;
        --ag-background-color: #ffffff;
        --ag-row-hover-color: rgba(0, 0, 0, 0.04);
        --ag-selected-row-background-color: rgba(60, 83, 142, 0.08);
        --ag-border-color: transparent;
        --ag-row-border-color: rgba(0, 0, 0, 0.38);
        --ag-row-border-style: solid;
        --ag-row-border-width: 1px;
        --ag-checkbox-checked-color: #3C538E;
        --ag-checkbox-unchecked-color: rgba(0, 0, 0, 0.54);
        --ag-checkbox-background-color: #ffffff;
        --ag-checkbox-border-radius: 4px;
        --ag-checkbox-border-color: rgba(0, 0, 0, 0.38);
    }
    
    .ag-theme-alpine .ag-root-wrapper {
        border: none;
    }
    
    .ag-theme-alpine .ag-cell {
        border-right: none !important;
    }
    
    .ag-theme-alpine .ag-header {
        border-bottom: none;
    }
    
    .ag-theme-alpine .ag-header-cell {
        border-right: none;
    }
    
    .ag-theme-alpine .ag-row {
        border-bottom: 1px solid rgba(0, 0, 0, 0.38);
    }
    
    .ag-theme-alpine .ag-row-selected {
        border-left: 3px solid #3C538E;
        background-color: rgba(60, 83, 142, 0.08);
    }
    
    .ag-theme-alpine .ag-checkbox-input-wrapper {
        border-radius: 4px;
    }
    
    .ag-theme-alpine .ag-checkbox-input-wrapper.ag-checked {
        background-color: #3C538E;
        border-color: #3C538E;
    }
    
    .ag-theme-alpine .ag-paging-panel {
        display: none !important;
    }
    
    .ag-theme-alpine .ag-body-viewport {
        scrollbar-width: thin;
    }
    
    .ag-theme-alpine .ag-body-viewport::-webkit-scrollbar {
        width: 8px;
        height: 8px;
    }
    
    .ag-theme-alpine .ag-body-viewport::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 4px;
    }
    
    .ag-theme-alpine .ag-body-viewport::-webkit-scrollbar-thumb {
        background: #c1c1c1;
        border-radius: 4px;
    }
    
    .ag-theme-alpine .ag-body-viewport::-webkit-scrollbar-thumb:hover {
        background: #a8a8a8;
    }
    
    .ag-theme-alpine .ag-cell {
        line-height: 48px;
        padding: 0 16px;
        display: flex;
        align-items: center;
        font-size: 16px;
    }
    
    .ag-theme-alpine .ag-header-cell-text {
        font-weight: 500;
        color: rgba(0, 0, 0, 0.87);
    }
    
    .ag-theme-alpine .ag-header-cell {
        padding: 0 16px;
        line-height: 56px;
    }
    
    .ag-theme-alpine .ag-cell-focus {
        border: none !important;
        outline: none !important;
    }
    
    .ag-theme-alpine .ag-row-even,
    .ag-theme-alpine .ag-row-odd {
        background-color: #ffffff;
    }
    
    .ag-theme-alpine .ag-checkbox-input-wrapper:hover {
        background-color: rgba(60, 83, 142, 0.08);
    }
    
    .ag-theme-alpine .ag-cell[col-id="actions"] {
        justify-content: flex-end;
    }
    
    .ag-theme-alpine .ag-overlay-wrapper {
        align-items: start;
    }
    
    .ag-theme-alpine .ag-overlay-loading-center {
        margin-top: 5rem;
    }
`;