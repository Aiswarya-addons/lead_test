frappe.listview_settings['Lead'] = {

    add_fields: [
        "name",
        "organization_name",
        "territory",
        "gender",
        "source",
        "request_type",
        "mobile_no",
        "email_id",
        "city",
        "country",
        "status"
    ],

    onload(listview) {

        if (!document.getElementById('lead-list-style')) {
            const style = document.createElement('style');
            style.id = 'lead-list-style';
            style.innerHTML = `
                .layout-side-section {
                    display: none !important;
                }
                .layout-main-section {
                    width: 100% !important;
                    max-width: 100% !important;
                    flex: 1 1 100% !important;
                    overflow: hidden !important;
                }
                .page-head,
                .list-filters-area,
                .filter-area {
                    position: sticky !important;
                    top: 0 !important;
                    z-index: 10 !important;
                    background: var(--bg-color, white) !important;
                    width: 100% !important;
                    overflow: hidden !important;
                }
                .result {
                    overflow-x: auto !important;
                    width: 100% !important;
                }
                .list-row-head,
                .list-row {
                    min-width: 2600px !important;
                    display: flex !important;
                }
                .list-row-col.hidden-xs {
                    display: flex !important;
                }
                .list-row-col {
                    min-width: 180px !important;
                    flex: 0 0 180px !important;
                    overflow: hidden !important;
                    text-overflow: ellipsis !important;
                    white-space: nowrap !important;
                }
                .list-row-col.list-subject {
                    min-width: 220px !important;
                    flex: 0 0 220px !important;
                }
                /* ID column — narrower since it's a short value */
                .list-row-col[data-fieldname="name"] {
                    min-width: 120px !important;
                    flex: 0 0 120px !important;
                }
            `;
            document.head.appendChild(style);
        }

        const observer = new MutationObserver(() => {
            const sideSection = document.querySelector('.layout-side-section');
            if (sideSection && sideSection.style.display !== 'none') {
                sideSection.style.setProperty('display', 'none', 'important');
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        $(document).on('page-change', () => observer.disconnect());
    }
};