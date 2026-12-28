// Written by tools/make-types.mjs from the API description of Koha 26.11.00. Do not edit by hand.
// A field is optional unless Koha's description says it is always there: older versions of Koha have fewer fields, and some
// come only with `embed`.

/** The Koha release these shapes were taken from. */
export const SCHEMAS_FROM = '26.11.00'

/** Every record of the API under the name Koha gives it: `Schemas['vendor']`. */
export interface Schemas {
  ISO18626request: Schemas["request"]
  ISO18626requestConfirmation: Schemas["requestConfirmation"]
  ISO18626requestingAgencyMessage: Schemas["requestingAgencyMessage"]
  ISO18626requestingAgencyMessageConfirmation: Schemas["requestingAgencyMessageConfirmation"]
  ISO18626supplyingAgencyMessage: Schemas["supplyingAgencyMessage"]
  ISO18626supplyingAgencyMessageConfirmation: Schemas["supplyingAgencyMessageConfirmation"]
  account_line: {
    account_line_id?: number | null
    amount: number
    amount_outstanding?: number
    cash_register_id?: number | null
    checkin_id?: number | null
    checkout_id?: number | null
    credit_number?: string | null
    credit_type?: string | null
    date?: string
    debit_type?: string | null
    description?: string | null
    interface?: string | null
    internal_note?: string | null
    item_id?: number | null
    library_id?: string | null
    old_checkout_id?: number | null
    patron_id?: number
    payment_type?: string | null
    payout_type?: string | null
    status?: string | null
    timestamp?: string
    user_id?: number | null
  }
  action: "StatusRequest" | "Received" | "Cancel" | "Renew" | "HoldReturn" | "ShippedReturn" | "ShippedForward" | "Notification" | "Lost"
  action_log: {
    action?: string | null
    action_id?: number
    diff?: string | null
    info?: string | null
    interface?: string | null
    item?: Record<string, unknown> | null
    librarian?: Record<string, unknown> | null
    module?: string | null
    object?: number | null
    patron?: Record<string, unknown> | null
    script?: string | null
    timestamp?: string
    trace?: string | null
    user?: number
  }
  additional_content: {
    additional_content_id: number
    category: string
    code: string
    expirationdate?: string
    library_id?: string | null
    location: string
    number?: number
    patron_id?: string | null
    published_on?: string
    translated_contents?: Array<unknown> | null
    updated_on?: string
  }
  address: {
    address?: Schemas["physicalAddress"]
  }
  advancededitormacro: {
    macro_id?: number
    macro_text: string | null
    name: string
    patron_id: number | null
    shared: boolean | null
  }
  agencyId: {
    agencyIdType: "DNUCNI" | "ICOLC" | "ISIL"
    agencyIdValue: string
  }
  allows_renewal: {
    allows_renewal?: boolean
    current_renewals?: number
    error?: string | null
    max_renewals?: number
    unseen_renewals?: number
  }
  authorised_value: {
    authorised_value_id?: number
    category_name: string
    description: string
    image_url?: string | null
    opac_description?: string | null
    value: string
  }
  authorised_value_category: {
    authorised_values?: Array<Schemas["authorised_value"]>
    category_name: string
    is_integer_only?: unknown
    is_system?: boolean
  }
  basket: {
    basket_group_id?: number | null
    basket_id?: number
    billing_library_id?: string | null
    close_date?: string | null
    closed?: boolean
    contract_id?: number | null
    create_items?: "ordering" | "receiving" | "cataloguing" | null
    creation_date?: string | null
    creator_id?: number | null
    days_late?: number | null
    delivery_library_id?: string | null
    internal_note?: string | null
    library_id?: number | null
    name?: string | null
    standing?: boolean
    vendor_id: number
    vendor_note?: string | null
  }
  biblio: {
    abstract?: string | null
    age_restriction?: string | null
    author?: string | null
    biblio_id: number
    cn_class?: string | null
    cn_item?: string | null
    cn_sort?: string | null
    cn_source?: string | null
    cn_suffix?: string | null
    collection_issn?: string | null
    collection_title?: string | null
    collection_volume?: string | null
    copyright_date?: number | null
    creation_date?: string | null
    ean?: string | null
    edition_statement?: string | null
    framework_id?: string | null
    illustrations?: string | null
    isbn?: string | null
    issn?: string | null
    item_type?: string | null
    lc_control_number?: string | null
    material_size?: string | null
    medium?: string | null
    notes?: string | null
    number?: string | null
    opac_suppressed?: boolean
    pages?: string | null
    part_name?: string | null
    part_number?: string | null
    publication_place?: string | null
    publication_year?: string | null
    publisher?: string | null
    serial?: boolean
    serial_total_issues?: number | string | null
    series_title?: string | null
    subtitle?: string | null
    timestamp?: string | null
    title?: string | null
    uniform_title?: string | null
    url?: string | null
    volume?: string | null
    volume_date?: string | null
    volume_description?: string | null
  }
  bibliographicInfo: {
    author?: string | null
    authorId?: string | null
    authorOfComponent?: string | null
    bibliographicItemId?: Array<Schemas["bibliographicItemId"]>
    bibliographicRecordId?: Array<Schemas["bibliographicRecordId"]>
    edition?: string | null
    estimatedNoPages?: string | null
    informationSource?: string | null
    issue?: string | null
    pagesRequested?: string | null
    seriesTitle?: string | null
    sponsor?: string | null
    subtitle?: string | null
    supplierUniqueRecordId?: string | null
    title?: string | null
    titleOfComponent?: string | null
    volume?: Array<unknown>
  }
  bibliographicItemId: {
    bibliographicItemIdentifier: string
    bibliographicItemIdentifierCode: "DOI" | "Handle" | "ISBN" | "ILII" | "ISSN" | "ISMN" | "NBN" | "URN"
  }
  bibliographicRecordId: {
    bibliographicRecordIdentifier: string
    bibliographicRecordIdentifierCode: "AMICUS" | "BL" | "FAUST" | "JNB" | "LA" | "LCCN" | "Medline" | "NCID" | "OCLC" | "PID" | "PMID" | "TP"
  }
  billingInfo: {
    address?: Schemas["address"]
    billingMethod?: Schemas["schemeValuePair"]
    billingName?: string | null
    maximumCosts?: Schemas["costs"]
    paymentMethod?: Schemas["paymentMethod"]
  }
  booking: {
    biblio?: Record<string, unknown>
    biblio_id: number
    booking_id?: number
    cancellation_reason?: string | null
    creation_date?: string
    end_date: string
    item?: Record<string, unknown> | null
    item_id?: number | null
    itemtype_id?: string | null
    modification_date?: string
    patron?: Record<string, unknown> | null
    patron_id: number
    pickup_library?: Record<string, unknown> | null
    pickup_library_id: string
    start_date: string
    status?: string | null
  }
  booking_availability: {
    availability: Record<string, unknown>
    item_ids: Array<number>
  }
  booking_patch: {
    biblio_id?: number
    booking_id?: number
    cancellation_reason?: string | null
    creation_date?: string
    end_date?: string
    item_id?: number | null
    itemtype_id?: string | null
    modification_date?: string
    patron_id?: number
    pickup_library_id?: string
    start_date?: string
    status?: string | null
  }
  bundle_link: {
    external_id?: string | null
    force_checkin?: boolean | null
    ignore_holds?: boolean | null
    item_id?: number | null
    marc_link?: boolean
  }
  cash_register: {
    archived?: boolean
    cash_register_id: number
    description?: string
    library_default?: boolean
    library_id: string
    name: string
    starting_float?: number | null
  }
  cashup: {
    amount?: number
    cash_register_id?: number
    cashup_id?: number
    manager?: Record<string, unknown> | null
    manager_id?: number
    summary?: Record<string, unknown>
    timestamp?: string
  }
  checkin: {
    action_tokens?: Record<string, unknown> | null
    checkin_id?: number
    checkout?: Record<string, unknown> | null
    checkout_id?: number | null
    claim?: Record<string, unknown> | null
    claim_id?: number | null
    credits?: Array<unknown> | null
    debits?: Array<unknown> | null
    desk?: Record<string, unknown> | null
    desk_id?: number | null
    exempt_fine?: boolean
    hold?: Record<string, unknown> | null
    hold_id?: number | null
    interface?: string | null
    item?: Record<string, unknown> | null
    item_id?: number
    library?: Record<string, unknown> | null
    library_id?: string
    local_use?: boolean
    messages?: Array<{
      message?: string
      payload?: Record<string, unknown> | null
      type?: string
    }> | null
    recall?: Record<string, unknown> | null
    recall_id?: number | null
    restriction?: Record<string, unknown> | null
    restriction_id?: number | null
    timestamp?: string
    transfer?: Record<string, unknown> | null
    transfer_id?: number | null
    user?: Record<string, unknown> | null
    user_id?: number | null
  }
  checkin_availability: {
    blockers?: Record<string, unknown>
    confirmation_token?: string | null
    confirms?: Record<string, unknown>
    error?: string
    error_code?: string
    item?: Record<string, unknown>
    warnings?: Record<string, unknown>
  }
  checkin_policy: {
    anonymous_patron_id: number | null
    auto_confirm_transfer: boolean
    block_return_lost: boolean
    block_return_withdrawn: boolean
    confirm_item_parts: boolean
    display_hold_groups: boolean
    dropbox_date: string
    dropbox_mode: boolean
    exempt_fine: boolean
    fine_notify_at_checkin: boolean
    forgive_hold_fees: boolean
    holds_auto_fill: boolean
    holds_auto_fill_print_slip: boolean
    max_returned_items: number
    recalls_enabled: boolean
    show_all_checkins: boolean
    specify_return_date: boolean
    transfers_block: boolean
    waiting_notify_at_checkin: boolean
  }
  checkout: {
    auto_renew?: boolean
    auto_renew_error?: string | null
    booking?: Record<string, unknown> | null
    booking_id?: number | null
    checkin_date?: string | null
    checkin_library_id?: string | null
    checkout_date?: string
    checkout_id?: number
    due_date?: string
    external_id?: string | null
    issuer?: Record<string, unknown> | null
    issuer_id?: number | null
    item?: Record<string, unknown> | null
    item_id?: number | null
    last_renewed_date?: string | null
    library?: Record<string, unknown> | null
    library_id?: string | null
    note?: string | null
    note_date?: string | null
    note_seen?: boolean | null
    onsite_checkout?: boolean
    patron?: Record<string, unknown> | null
    patron_id?: number | null
    renewals_count?: number | null
    timestamp?: string
    unseen_renewals?: number | null
  }
  checkout_availability: {
    blockers?: Record<string, unknown>
    confirmation_token?: string | null
    confirms?: Record<string, unknown>
    warnings?: Record<string, unknown>
  }
  checkouts: Array<Schemas["checkout"]>
  "circ-rule-kind": {
    scope: Array<"branchcode" | "categorycode" | "itemtype">
  }
  circulation_rules: {
    context: {
      item_type_id?: string
      library_id?: string
      patron_category_id?: string
    }
  }
  circulation_rules_config: {
    permissions?: Record<string, unknown>
  }
  city: {
    city_id?: number
    country: string | null
    name: string
    postal_code: string | null
    state: string | null
  }
  club_hold: {
    biblio_id?: number
    club_hold_id?: number
    club_id?: number
    date_created?: string
    item_id?: string | null
  }
  confirmationHeader: {
    messageStatus: Schemas["messageStatus"]
    requestingAgencyId?: Schemas["agencyId"]
    requestingAgencyRequestId?: string
    supplyingAgencyId?: Schemas["agencyId"]
    timestamp: string
    timestampReceived: string
  }
  costs: {
    currencyCode: string
    monetaryValue: number
  }
  courierName: "DB Schenker" | "DHL" | "Fedex" | "PostNord AB" | "UPS"
  credit: {
    account_line_id?: number | null
    amount: number
    amount_outstanding?: number
    cash_register_id?: number | null
    checkin_id?: number | null
    credit_number?: string | null
    date?: string
    description?: string | null
    interface?: string | null
    internal_note?: string | null
    library_id?: string | null
    patron_id?: number
    payment_type?: string | null
    status?: string | null
    timestamp?: string
    type?: string | null
    user_id?: number | null
  }
  debit: {
    account_line_id?: number | null
    amount: number
    amount_outstanding?: number
    cash_register_id?: number | null
    checkin_id?: number | null
    checkout_id?: number | null
    date?: string
    description?: string | null
    interface?: string | null
    internal_note?: string | null
    item_id?: number | null
    library_id?: string | null
    old_checkout_id?: number | null
    patron_id?: number
    payout_type?: string | null
    status?: string | null
    timestamp?: string
    type?: string | null
    user_id?: number | null
  }
  deliveryInfo: {
    URL?: string | null
    address?: Schemas["address"]
    dateSent: string
    deliveryCosts?: Array<Schemas["costs"]>
    deliveryMethod?: Schemas["deliveryMethod"]
    itemFormat?: Array<Schemas["itemFormat"]>
    itemId?: string | null
    loanCondition?: Array<Schemas["loanCondition"]>
    paymentMethod?: Schemas["paymentMethod"]
    sentToPatron?: boolean | null
    serviceType?: Schemas["serviceType"]
  }
  deliveryMethod: "ArticleExchange" | "Courier" | "Email" | "FTP" | "Mail" | "Odyssey" | "URL"
  desk: {
    desk_id: number
    library_id: string
    name: string
  }
  edifact_file: {
    basket?: Record<string, unknown> | null
    basket_id?: string | null
    edi_acct?: string | null
    errors?: Array<unknown>
    filename?: string | null
    id?: number
    raw_msg?: string | null
    status?: string | null
    transfer_date?: string | null
    type?: string
    vendor?: Record<string, unknown> | null
    vendor_id?: string | null
  }
  erm_agreement: {
    _strings?: Record<string, unknown> | null
    agreement_id: number
    agreement_licenses?: Array<Schemas["erm_agreement_license"]>
    agreement_relationships?: Array<Schemas["erm_agreement_relationship"]>
    closure_reason?: string | null
    description?: string | null
    documents?: Array<Schemas["erm_document"]>
    extended_attributes?: Array<Schemas["extended_attribute_value"]>
    is_perpetual: boolean
    license_info?: string | null
    name: string
    periods?: Array<Schemas["erm_agreement_period"]>
    renewal_priority?: string | null
    status: string
    user_roles?: Array<Schemas["erm_user_role"]>
    vendor?: Record<string, unknown> | null
    vendor_id?: number | null
  }
  erm_agreement_license: {
    agreement_id?: number
    agreement_license_id?: number
    license_id: number
    notes?: string | null
    physical_location?: string | null
    status: string
    uri?: string | null
  }
  erm_agreement_period: {
    _strings?: Record<string, unknown> | null
    agreement_id?: number
    agreement_period_id?: number
    cancellation_deadline?: string | null
    ended_on?: string | null
    extended_attributes?: Array<Schemas["extended_attribute_value"]>
    notes?: string | null
    started_on: string
  }
  erm_agreement_relationship: {
    agreement_id?: number
    notes?: string | null
    related_agreement_id: number
    relationship: "supersedes" | "is-superseded-by" | "provides_post-cancellation_access_for" | "has-post-cancellation-access-in" | "tracks_demand-driven_acquisitions_for" | "has-demand-driven-acquisitions-in" | "has_backfile_in" | "has_frontfile_in" | "related_to"
  }
  erm_config: {
    settings?: Record<string, unknown>
  }
  erm_counter_file: {
    counter_logs?: Array<Schemas["erm_counter_log"]>
    date_uploaded?: string
    erm_counter_files_id?: number
    file_content: string
    filename: string
    type?: string | null
    usage_data_provider_id: number
  }
  erm_counter_log: {
    counter_files_id: number | null
    erm_counter_log_id?: number
    filename: string | null
    importdate?: string
    logdetails?: string | null
    patron?: Record<string, unknown> | null
    patron_id: number | null
    usage_data_provider_id?: number | null
  }
  erm_counter_registry: {
    abbrev?: string | null
    address?: string | null
    address_country?: Record<string, unknown> | string
    audited?: boolean
    contact?: Record<string, unknown> | null
    content_provider_name?: string | null
    host_types?: Array<Record<string, unknown>>
    id?: string
    name?: string
    reports?: Array<Record<string, unknown>>
    sushi_services?: Array<Record<string, unknown>>
    website?: string | null
  }
  erm_custom_report: {
    erm_usage_muses?: Array<Schemas["erm_usage_mus"]>
    erm_usage_yuses?: Array<Schemas["erm_usage_yus"]>
    metric_type?: string | null
    online_issn?: string | null
    print_issn?: string | null
    provider_name?: string | null
    publisher?: string | null
    publisher_id?: string | null
    title?: string | null
    title_doi?: string | null
    title_id?: number
    title_uri?: string | null
    usage_data_provider_id?: number
  }
  erm_default_usage_report: {
    erm_default_usage_report_id?: number
    report_name: string
    report_url_params: string
  }
  erm_document: {
    agreement_id?: number | null
    document_id?: number
    file_content?: string | null
    file_description?: string | null
    file_name?: string | null
    file_type?: string | null
    license_id?: number | null
    notes?: string | null
    physical_location?: string | null
    uploaded_on?: string | null
    uri?: string | null
  }
  erm_eholdings_package: {
    _strings?: Record<string, unknown> | null
    content_type?: string | null
    created_on?: string | null
    extended_attributes?: Array<Schemas["extended_attribute_value"]>
    external_id?: string | null
    is_selected?: boolean | null
    koha_internal_id?: number | null
    name: string
    notes?: string | null
    package_agreements?: Array<Schemas["erm_eholdings_package_agreement"]>
    package_id?: string
    package_type?: string | null
    provider?: string | null
    resources?: Array<Schemas["erm_eholdings_resource"]>
    resources_count?: number | null
    vendor?: Record<string, unknown> | null
    vendor_id?: number | null
  }
  erm_eholdings_package_agreement: {
    agreement_id: number
    package_id?: number
  }
  erm_eholdings_resource: {
    ended_on?: string | null
    is_selected?: boolean | null
    package?: Record<string, unknown> | null
    package_id: string | null
    proxy?: string | null
    resource_id?: string
    started_on?: string | null
    title?: Record<string, unknown> | null
    title_id?: number | null
    vendor?: Record<string, unknown> | null
    vendor_id?: number | null
  }
  erm_eholdings_title: {
    _strings?: Record<string, unknown> | null
    access_type?: string | null
    biblio_id?: number | null
    coverage_depth?: string | null
    create_linked_biblio?: boolean | null
    date_first_issue_online?: string | null
    date_last_issue_online?: string | null
    date_monograph_published_online?: string | null
    date_monograph_published_print?: string | null
    embargo_info?: string | null
    extended_attributes?: Array<Schemas["extended_attribute_value"]>
    external_id?: string | null
    first_author?: string | null
    first_editor?: string | null
    is_selected?: boolean | null
    monograph_edition?: string | null
    monograph_volume?: string | null
    notes?: string | null
    num_first_issue_online?: string | null
    num_first_vol_online?: string | null
    num_last_issue_online?: string | null
    num_last_vol_online?: string | null
    online_identifier?: string | null
    parent_publication_title_id?: string | null
    preceding_publication_title_id?: string | null
    print_identifier?: string | null
    publication_title: string
    publication_type?: string | null
    publisher_name?: string | null
    resources?: Array<Schemas["erm_eholdings_resource"]>
    title_id?: number
    title_url?: string | null
  }
  erm_license: {
    _strings?: Record<string, unknown> | null
    description?: string | null
    documents?: Array<Schemas["erm_document"]>
    ended_on?: string | null
    extended_attributes?: Array<Schemas["extended_attribute_value"]>
    license_id: number
    name: string
    started_on?: string | null
    status: string
    type: string
    user_roles?: Array<Schemas["erm_user_role"]>
    vendor?: Record<string, unknown> | null
    vendor_id?: number | null
  }
  erm_sushi_service: {
    api_key_info?: string | null
    api_key_required?: boolean | null
    contact?: Array<Record<string, unknown>>
    counter_release?: string | null
    credentials_auto_expire?: boolean | null
    credentials_auto_expire_info?: string | null
    customer_id_info?: string | null
    customizations_in_place?: boolean | null
    customizations_info?: string | null
    data_host?: string | null
    id?: string
    ip_address_authorization?: boolean | null
    ip_address_authorization_info?: string | null
    last_audit?: Record<string, unknown>
    migrations?: Array<Record<string, unknown>>
    notification_count?: number | null
    notifications_url?: string | null
    platform_attr_required?: boolean | null
    platform_specific_info?: string | null
    request_volume_limits_applied?: boolean | null
    request_volume_limits_info?: string | null
    requestor_id_info?: string | null
    requestor_id_required?: boolean | null
    url?: string | null
  }
  erm_usage_data_provider: {
    active?: number | null
    aggregator?: string | null
    api_key?: string | null
    counter_files?: Array<Schemas["erm_counter_file"]>
    customer_id: string | null
    description?: string | null
    earliest_database?: string | null
    earliest_item?: string | null
    earliest_platform?: string | null
    earliest_title?: string | null
    erm_usage_data_provider_id?: number
    erm_usage_databases?: Array<Schemas["erm_usage_database"]>
    erm_usage_items?: Array<Schemas["erm_usage_item"]>
    erm_usage_platforms?: Array<Schemas["erm_usage_platform"]>
    erm_usage_titles?: Array<Schemas["erm_usage_title"]>
    last_run?: string | null
    latest_database?: string | null
    latest_item?: string | null
    latest_platform?: string | null
    latest_title?: string | null
    method?: string | null
    metric_type?: string | null
    name: string
    report_release: string | null
    report_types?: string | null
    requestor_email?: string | null
    requestor_id: string | null
    requestor_name?: string | null
    service_platform?: string | null
    service_type?: string | null
    service_url: string | null
  }
  erm_usage_database: {
    database: string | null
    database_id?: number
    erm_usage_muses?: Array<Schemas["erm_usage_mus"]>
    erm_usage_yuses?: Array<Schemas["erm_usage_yus"]>
    platform?: string | null
    publisher?: string | null
    publisher_id?: string | null
    usage_data_provider_id: number
  }
  erm_usage_item: {
    erm_usage_muses?: Array<Schemas["erm_usage_mus"]>
    erm_usage_yuses?: Array<Schemas["erm_usage_yus"]>
    item: string | null
    item_id?: number
    platform?: string | null
    publisher?: string | null
    usage_data_provider_id: number
  }
  erm_usage_mus: {
    access_type?: string | null
    database_id?: number | null
    item_id?: number | null
    metric_type?: string | null
    month?: number | null
    monthly_usage_summary_id?: number
    platform_id?: number | null
    report_type?: string | null
    title_id: number | null
    usage_count?: number | null
    usage_data_provider_id: number | null
    year?: number | null
    yop?: string | null
  }
  erm_usage_platform: {
    erm_usage_muses?: Array<Schemas["erm_usage_mus"]>
    erm_usage_yuses?: Array<Schemas["erm_usage_yus"]>
    platform: string | null
    platform_id?: number
    usage_data_provider_id: number
  }
  erm_usage_title: {
    erm_usage_muses?: Array<Schemas["erm_usage_mus"]>
    erm_usage_yuses?: Array<Schemas["erm_usage_yus"]>
    isbn?: string | null
    metric_type?: string | null
    online_issn?: string | null
    platform?: string | null
    print_issn?: string | null
    proprietary_id?: string | null
    provider_name?: string | null
    publisher?: string | null
    publisher_id?: string | null
    title: string | null
    title_doi?: string | null
    title_id?: number
    title_uri?: string | null
    usage_data_provider_id: number
  }
  erm_usage_yus: {
    access_type?: string | null
    database_id?: number | null
    item_id?: number | null
    metric_type?: string | null
    platform_id?: number | null
    report_type?: string | null
    title_id: number | null
    totalcount?: number | null
    usage_data_provider_id: number | null
    year?: number | null
    yearly_usage_summary_id?: number
    yop?: string | null
  }
  erm_user_role: {
    agreement_id?: number | null
    license_id?: number | null
    patron?: Record<string, unknown> | null
    role: string
    user_id: number
    user_role_id?: number
  }
  error: {
    error?: string
    error_code?: string
    policy?: Schemas["module_policy"]
  }
  errorData: {
    errorType: Schemas["errorType"]
    errorValue?: string | null
  }
  errorType: {
    errorType: "UnsupportedActionType" | "UnsupportedReasonForMessageType" | "UnrecognisedDataElement" | "UnrecognisedDataValue" | "BadlyFormedMessage"
  }
  extended_attribute_type: {
    authorised_value_category_name?: string | null
    extended_attribute_type_id: number
    marc_field?: string
    marc_field_mode?: "get" | "set"
    name?: string
    repeatable?: boolean
    resource_type: string
    searchable?: boolean
  }
  extended_attribute_value: {
    field_id?: number
    id?: string
    record_id?: string
    value?: string
  }
  file_transport: {
    auth_mode?: "password" | "key_file" | "noauth"
    copy_file_attrs?: boolean
    debug?: boolean
    download_directory?: string | null
    file_transport_id?: number
    host?: string
    key_file?: string | null
    name: string
    passive?: boolean
    password?: string | null
    port?: number
    status?: Record<string, unknown> | null
    transport?: "ftp" | "sftp" | "file"
    upload_directory?: string | null
    user_name?: string | null
  }
  fund: {
    budget_id?: number | null
    code?: string | null
    fund_access?: number | null
    fund_id?: number
    fund_owner_id?: number | null
    library_id?: string | null
    name: string | null
    notes?: string | null
    parent_fund_id?: number | null
    statistic1_auth_value_category?: string | null
    statistic2_auth_value_category?: string | null
    timestamp?: string
    total_amount?: number | null
    warn_at_amount?: number | null
    warn_at_percentage?: number | null
  }
  hold: {
    _strings?: Record<string, unknown> | null
    biblio?: Record<string, unknown> | null
    biblio_id?: number | null
    cancellation_date?: string | null
    cancellation_reason?: string | null
    cancellation_requested?: boolean | null
    deleted_biblio?: Record<string, unknown> | null
    deleted_biblio_id?: number | null
    desk_id?: number | null
    expiration_date?: string | null
    hold_date?: string | null
    hold_group_id?: number | null
    hold_id?: number
    iso18626_request?: Record<string, unknown> | null
    item?: Record<string, unknown> | null
    item_group?: Record<string, unknown> | null
    item_group_id?: string | null
    item_id?: number | null
    item_level?: boolean
    item_level_holds_count?: number | null
    item_type_id?: string | null
    lowest_priority?: boolean
    non_priority?: boolean
    notes?: string | null
    patron?: Record<string, unknown> | null
    patron_expiration_date?: string | null
    patron_id?: number
    pickup_library?: Record<string, unknown> | null
    pickup_library_id?: string | null
    priority?: number | null
    status?: string | null
    suspended?: boolean
    suspended_until?: string | null
    timestamp?: string
    waiting_date?: string | null
  }
  hold_group: {
    borrowernumber?: number
    hold_group_id?: number
    holds?: Array<unknown> | null
    target_hold_id?: number
  }
  holds: Array<Schemas["hold"]>
  holds_queue_item: {
    _strings?: Record<string, unknown> | null
    barcode?: string | null
    biblio?: Record<string, unknown> | null
    biblio_id?: number | null
    callnumber?: string | null
    ccode_description?: string | null
    hold_date?: string | null
    hold_group_id?: number | null
    holding_library_id?: string | null
    item?: Record<string, unknown> | null
    item_id?: number
    item_level?: boolean
    item_type_id?: string | null
    itype_description?: string | null
    local_holdgroup_match?: boolean | null
    location_description?: string | null
    notes?: string | null
    patron?: Record<string, unknown> | null
    patron_id?: number
    pickup_library?: Record<string, unknown> | null
    pickup_library_id?: string | null
  }
  identity_provider: {
    code: string
    config: Record<string, unknown>
    description?: string
    domains?: Array<unknown> | null
    icon_url?: string | null
    identity_provider_id?: number
    mapping?: Record<string, unknown> | null
    matchpoint?: "email" | "userid" | "cardnumber"
    protocol: "OAuth" | "OIDC" | "CAS (not implemented)" | "LDAP (not implemented)"
  }
  identity_provider_domain: {
    allow_opac: boolean
    allow_staff: boolean
    auto_register_opac: boolean
    auto_register_staff: boolean
    default_category_id: string | null
    default_library_id: string | null
    domain: string | null
    identity_provider_domain_id: number
    identity_provider_id?: number
    update_on_auth: boolean
  }
  ill_backend: {
    capabilities?: Record<string, unknown>
    ill_backend_id?: string
    statuses?: Array<Schemas["ill_status"]>
  }
  ill_backends: Array<Schemas["ill_backend"]>
  ill_batch: {
    _strings?: Record<string, unknown> | null
    backend: string
    cardnumber?: string
    ill_batch_id?: number
    library?: Record<string, unknown> | null
    library_id: string
    name: string
    patron?: Record<string, unknown> | null
    patron_id?: string
    requests?: Array<unknown> | null
    requests_count?: number | null
    status?: Record<string, unknown> | null
    status_code: string
  }
  ill_batches: Array<Schemas["ill_batch"]>
  ill_batchstatus: {
    code: string
    id?: string
    is_system: boolean
    name: string
  }
  ill_batchstatuses: Array<Schemas["ill_batchstatus"]>
  ill_config: {
    settings?: Record<string, unknown>
  }
  ill_request: {
    _strings?: Record<string, unknown> | null
    access_url?: string | null
    biblio?: Record<string, unknown> | null
    biblio_id?: number | null
    comments?: Array<unknown> | null
    comments_count?: number | null
    completed_date?: string | null
    cost?: string | null
    due_date?: string | null
    extended_attributes?: Array<unknown> | null
    id_prefix?: string | null
    ill_backend_id?: string
    ill_backend_request_id?: string | null
    ill_batch?: Record<string, unknown> | null
    ill_batch_id?: number | null
    ill_request_id?: number
    library?: Record<string, unknown> | null
    library_id?: string
    managedby?: number | null
    manager?: Record<string, unknown> | null
    medium?: string | null
    opac_notes?: string | null
    paid_price?: string | null
    patron?: Record<string, unknown> | null
    patron_id?: number | null
    replied_date?: string | null
    requested_date?: string | null
    staff_notes?: string | null
    status?: string
    status_av?: string | null
    timestamp?: string
  }
  ill_status: {
    backend?: string
    category?: string
    code?: string
    str?: string
    type?: string
  }
  import_batch_profile: {
    comments?: string | null
    encoding?: string | null
    format?: string | null
    item_action?: string | null
    matcher_id?: number | null
    name?: string
    nomatch_action?: string | null
    overlay_action?: string | null
    parse_items?: boolean | null
    profile_id?: number
    record_type?: string | null
    template_id?: number | null
  }
  import_batch_profiles: Array<Schemas["import_batch_profile"]>
  import_record_match: {
    candidate_match_id?: number
    chosen?: boolean
    import_record_id?: number
    score?: number
  }
  invoice: {
    close_date?: string
    closed?: boolean
    invoice_date?: string | null
    invoice_id?: number
    invoice_number?: string
    shipping_cost?: number | null
    shipping_cost_budget_id?: number | null
    shipping_date?: string | null
    vendor_id?: number
  }
  iso18626_request: {
    biblio_id?: number | null
    created_on?: string | null
    hold?: Record<string, unknown> | null
    hold_id?: number | null
    iso18626_request_id?: number
    iso18626_requesting_agency_id?: number
    issue_id?: number | null
    messages?: Array<unknown> | null
    pending_requesting_agency_action?: "Cancel" | "Renew" | null
    requestingAgencyRequestId?: string
    requesting_agency?: Record<string, unknown> | null
    service_type: Schemas["serviceType"]
    status: string
    supplyingAgencyId?: string | null
    updated_on?: string | null
  }
  iso18626_requesting_agency: {
    account_id: string
    callback_endpoint: string
    ill_partner?: Record<string, unknown> | null
    iso18626_requesting_agency_id: number
    name: string
    patron_id?: number | null
    securityCode: string
    type: "DNUCNI" | "ICOLC" | "ISIL"
  }
  item: {
    _status?: Array<unknown> | null
    _strings?: Record<string, unknown> | null
    acquisition_date?: string | null
    acquisition_source?: string | null
    analytics_count?: number | null
    biblio?: Record<string, unknown> | null
    biblio_id?: number
    bookable?: boolean | null
    bundle_host?: Record<string, unknown> | null
    bundle_items_lost_count?: number | null
    bundle_items_not_lost_count?: number | null
    call_number_sort?: string | null
    call_number_source?: string | null
    callnumber?: string | null
    checked_out_date?: string | null
    checkout?: Record<string, unknown> | null
    checkouts_count?: number | null
    coded_location_qualifier?: string | null
    collection_code?: string | null
    copy_number?: string | null
    course_item?: Record<string, unknown> | null
    cover_image_ids?: Array<unknown> | null
    damaged_date?: string | null
    damaged_status?: number
    deleted_on?: string | null
    effective_bookable?: boolean
    effective_item_type_id?: string | null
    effective_not_for_loan_status?: number
    exclude_from_local_holds_priority?: boolean
    extended_subfields?: string | null
    external_id?: string | null
    first_hold?: Record<string, unknown> | null
    holding_library?: Record<string, unknown> | null
    holding_library_id?: string | null
    holds_count?: number | null
    home_library?: Record<string, unknown> | null
    home_library_id?: string | null
    in_bundle?: boolean | null
    internal_notes?: string | null
    inventory_number?: string | null
    item_group_item?: Record<string, unknown> | null
    item_id?: number
    item_type?: Record<string, unknown> | null
    item_type_id?: string | null
    last_checkout_date?: string | null
    last_seen_date?: string | null
    localuse?: number | null
    location?: string | null
    lost_date?: string | null
    lost_status?: number
    materials_notes?: string | null
    new_status?: string | null
    not_for_loan_status?: number
    permanent_location?: string | null
    public_notes?: string | null
    purchase_price?: number | null
    recall?: Record<string, unknown> | null
    renewals_count?: number | null
    replacement_price?: number | null
    replacement_price_date?: string | null
    restricted_status?: number | null
    return_claim?: Record<string, unknown> | null
    return_claims?: Array<unknown>
    serial_issue_number?: string | null
    serial_item?: Record<string, unknown> | null
    shelving_control_number?: number | null
    timestamp?: string
    transfer?: Record<string, unknown> | null
    uri?: string | null
    withdrawn?: number
    withdrawn_date?: string | null
  }
  itemFormat: "CassetteTape" | "CD" | "CD-ROM" | "Daisy-ROM" | "DVD" | "EPUB" | "EPUB2" | "EPUB3" | "JPEG" | "LargePrint" | "LP" | "Microform" | "MP3" | "Multimedia" | "PaperCopy" | "PDF" | "Printed" | "Tape" | "TIFF" | "UltraHD" | "VHS"
  item_group: {
    biblio_id: number
    creation_date?: string
    description?: string
    display_order?: number
    item_group_id: number
    items?: Array<unknown> | null
    modification_date?: string
  }
  item_list: {
    branchcode?: string
    can_delete?: boolean
    can_manage?: boolean
    can_read?: boolean
    can_update?: boolean
    created_date?: string
    id: number
    item_list_contents_count?: number
    item_list_shares_count?: number
    name: string
    owner: number | null
    updated_date?: string
    visibility?: "private" | "group" | "public"
  }
  item_list_share: {
    borrowernumber: number | Record<string, unknown>
    created_date?: string
    item_list_id: number
    patron?: Record<string, unknown>
    permission: "view" | "edit"
  }
  item_lists_config: {
    borrowernumber?: number
    permissions?: Record<string, unknown>
  }
  item_type: {
    automatic_checkin?: boolean
    bookable?: boolean
    checkin_message?: string | null
    checkin_message_type?: string | null
    checkprevcheckout?: "yes" | "no" | "inherit"
    daily_rental_charge?: number | null
    daily_rental_charge_calendar?: boolean
    default_replacement_cost?: number | null
    description?: string
    hide_in_opac?: boolean
    hourly_rental_charge?: number | null
    hourly_rental_charge_calendar?: boolean
    image_url?: string | null
    item_type_id: string
    not_for_loan_status?: boolean
    parent_type?: string | null
    process_fee?: number | null
    rentalcharge?: number | null
    searchcategory?: string | null
    sip_magnetic?: boolean | null
    sip_media_type?: string | null
    summary?: string | null
    translated_descriptions?: Array<Schemas["item_type_translated_description"]>
  }
  item_type_translated_description: {
    lang: string
    translation: string
  }
  job: {
    context?: Record<string, unknown>
    data?: Record<string, unknown> | null
    ended_date?: string | null
    enqueued_date?: string
    job_id?: number
    patron_id?: string | null
    progress?: string | null
    queue?: string
    report_id?: number | null
    size?: string | null
    started_date?: string | null
    status?: string
    type?: string
  }
  koha_version: {
    development?: string | null
    maintenance?: string
    major?: string
    minor?: string
    release?: string
    version?: string
  }
  library: {
    address1?: string | null
    address2?: string | null
    address3?: string | null
    cash_registers?: Array<unknown> | null
    city?: string | null
    country?: string | null
    desks?: Array<unknown> | null
    email?: string | null
    fax?: string | null
    geolocation?: string | null
    ill_email?: string | null
    ip?: string | null
    library_hours?: Array<unknown> | null
    library_id: string
    marc_org_code?: string | null
    name: string
    needs_override?: boolean
    notes?: string | null
    phone?: string | null
    pickup_items?: Array<number> | null
    pickup_location?: boolean
    postal_code?: string | null
    public?: boolean
    reply_to_email?: string | null
    return_path_email?: string | null
    smtp_server?: Record<string, unknown> | null
    state?: string | null
    url?: string | null
  }
  library_group: {
    created_on?: string | null
    description?: string | null
    hide_patron_info: boolean
    is_local_float_group: boolean
    is_local_hold_group: boolean
    is_opac_search_group: boolean
    is_record_source_editing_group: boolean
    is_staff_search_group: boolean
    library_group_id: number
    library_id?: string | null
    limit_item_editing: boolean
    limit_report_access: boolean
    parent_id?: number | null
    title: string | null
    updated_on?: string
  }
  list: {
    allow_change_from_others: boolean
    allow_change_from_owner: boolean
    creation_date: string
    default_sort_field?: string
    list_id: number
    name: string
    owner_id?: number
    public: boolean
    updated_on_date: string
  }
  loanCondition: "LibraryUseOnly" | "WatchLibraryUseOnly" | "NoReproduction" | "SignatureRequired" | "SpecCollSupervReq"
  merge_biblios: {
    biblio_id_to_merge: number
    datarecord?: Record<string, unknown> | null
    framework_to_use?: string | null
    rules?: string | null
  }
  message: {
    library_id?: string | null
    manager_id?: number | null
    message: string
    message_date?: string | null
    message_id?: number
    message_type: "L" | "B"
    patron_id: number
    patron_read_date?: string | null
  }
  messageInfo: {
    answerYesNo?: Schemas["yesNo"]
    note?: string | null
    reasonForMessage?: Schemas["reasonForMessage"]
    reasonRetry?: "AtBindery" | "CostExceedsMaxCost" | "CourierNotSupp" | "MultiVolAvail" | "MustMeetLoanCondition" | "NotCurrentAvailableForILL" | "NotFoundAsCited" | "OnLoan" | "OnOrder" | "ReqDelDateNotPossible" | "ReqDelMethodNotSupp" | "ReqEditionNotPossible" | "ReqFormatNotPossible" | "ReqPayMethodNotSupported" | "ReqServLevelNotSupp" | "ReqServTypeNotPossible"
    reasonUnfilled?: "NonCirculating" | "NotAvailableForILL" | "NotHeld" | "NotOnShelf" | "PolicyProblem" | "PoorCondition"
  }
  messageStatus: "OK" | "ERROR"
  message_patch: {
    library_id?: string | null
    manager_id?: number | null
    message?: string
    message_type?: "L" | "B"
    patron_id?: number
    patron_read_date?: string | null
  }
  module_policy: {
    checkin?: Schemas["checkin_policy"]
    global: Schemas["module_policy_global"]
    module: "checkin"
  }
  module_policy_global: {
    audio_alerts: boolean
    catalog_concerns: boolean
  }
  order: {
    basket?: Record<string, unknown> | null
    basket_id?: number | null
    biblio?: Record<string, unknown> | null
    biblio_id?: number | null
    cancellation_date?: string | null
    cancellation_reason?: string | null
    claims_count?: number
    created_by?: number | null
    creator?: Record<string, unknown> | null
    currency?: string | null
    current_item_level_holds_count?: number
    date_received?: string | null
    deleted_biblio_id?: number | null
    discount_rate?: number | null
    ecost?: number | null
    ecost_tax_excluded?: number | null
    ecost_tax_included?: number | null
    entry_date?: string | null
    estimated_delivery_date?: string | null
    fund?: Record<string, unknown> | null
    fund_id?: number
    internal_note?: string | null
    invoice?: Record<string, unknown> | null
    invoice_currency?: string | null
    invoice_id?: number | null
    invoice_unit_price?: number | null
    items?: Array<unknown>
    last_claim_date?: string | null
    list_price?: number | null
    order_id?: number
    parent_order_id?: number | null
    quantity?: number | null
    quantity_received?: number
    replacement_price?: number | null
    rrp?: number | null
    rrp_tax_excluded?: number | null
    rrp_tax_included?: number | null
    shipping_cost?: number | null
    statistics_1?: string | null
    statistics_1_authcat?: string | null
    statistics_2?: string | null
    statistics_2_authcat?: string | null
    status?: "new" | "ordered" | "partial" | "complete" | "cancelled"
    subscription?: Record<string, unknown> | null
    subscription_id?: number | null
    tax_rate_on_ordering?: number | null
    tax_rate_on_receiving?: number | null
    tax_value_on_ordering?: number | null
    tax_value_on_receiving?: number | null
    timestamp?: string
    uncertain_price?: boolean
    unit_price?: number | null
    unit_price_tax_excluded?: number | null
    unit_price_tax_included?: number | null
    vendor_note?: string | null
  }
  order_claim: {
    date_claimed?: string
    order_claim_id?: number
    order_id?: number
  }
  patron: {
    _strings?: Record<string, unknown> | null
    account_balance?: number | null
    address?: string | null
    address2?: string | null
    altaddress_address?: string | null
    altaddress_address2?: string | null
    altaddress_city?: string | null
    altaddress_country?: string | null
    altaddress_email?: string | null
    altaddress_notes?: string | null
    altaddress_phone?: string | null
    altaddress_postal_code?: string | null
    altaddress_state?: string | null
    altaddress_street_number?: string | null
    altaddress_street_type?: string | null
    altcontact_address?: string | null
    altcontact_address2?: string | null
    altcontact_city?: string | null
    altcontact_country?: string | null
    altcontact_firstname?: string | null
    altcontact_phone?: string | null
    altcontact_postal_code?: string | null
    altcontact_state?: string | null
    altcontact_surname?: string | null
    anonymized?: boolean
    autorenew_checkouts?: boolean
    cardnumber?: string | null
    category_id: string
    check_previous_checkout?: "yes" | "no" | "inherit"
    checkouts_count?: number | null
    city?: string | null
    country?: string | null
    date_enrolled?: string | null
    date_of_birth?: string | null
    date_renewed?: string | null
    email?: string | null
    expired?: boolean
    expiry_date?: string | null
    extended_attributes?: Array<Schemas["patron_extended_attribute"]>
    fax?: string | null
    firstname?: string | null
    gender?: string | null
    incorrect_address?: boolean | null
    initials?: string | null
    lang?: string
    last_seen?: string | null
    library?: Record<string, unknown> | null
    library_id: string
    login_attempts?: number | null
    middle_name?: string | null
    mobile?: string | null
    notification_summary?: Record<string, unknown> | null
    opac_notes?: string | null
    other_name?: string | null
    overdrive_auth_token?: string | null
    overdues_count?: number | null
    patron_card_lost?: boolean | null
    patron_id?: number
    phone?: string | null
    postal_code?: string | null
    preferred_name?: string | null
    primary_contact_method?: string | null
    privacy?: number
    privacy_guarantor_checkouts?: boolean
    privacy_guarantor_fines?: boolean
    pronouns?: string | null
    protected?: boolean
    relationship_type?: string | null
    restricted?: boolean
    secondary_email?: string | null
    secondary_phone?: string | null
    self_renewal_available?: boolean
    sms_number?: string | null
    sms_provider_id?: number | null
    staff_notes?: string | null
    state?: string | null
    statistics_1?: string | null
    statistics_2?: string | null
    street_number?: string | null
    street_type?: string | null
    surname: string | null
    title?: string | null
    updated_on?: string
    userid?: string | null
  }
  patronInfo: {
    address?: Array<Schemas["address"]>
    givenName?: string | null
    patronId?: string | null
    patronType?: "Adult" | "Child" | "DoctoralStudent" | "Faculty" | "GraduateStudent" | "PostdoctoralResearcher" | "PostgraduateStudent" | "Researcher" | "Staff" | "Student" | "UnderGraduateStudent"
    sendToPatron?: Schemas["yesNo"]
    surname?: string | null
  }
  patron_account_credit: {
    account_lines_ids?: Array<number>
    amount: number
    credit_type?: string
    date?: string
    description?: string
    library_id?: string | null
    note?: string
    payment_type?: string
  }
  patron_account_link: {
    account_link_id?: number
    created_on?: string
    link_group_id?: number
    patron_id?: number
  }
  patron_balance: {
    balance: number
    outstanding_credits?: {
      lines?: Array<Schemas["account_line"]>
      total?: number
    }
    outstanding_debits?: {
      lines?: Array<Schemas["account_line"]>
      total?: number
    }
  }
  patron_category: {
    block_expired_patron_opac_actions?: string
    can_be_guarantee?: boolean
    can_place_ill_in_opac?: boolean
    category_type?: string
    change_password?: boolean | null
    check_prev_checkout?: "yes" | "no" | "inherit"
    default_privacy?: "default" | "never" | "forever"
    enforce_expiry_notice?: boolean
    enrolment_fee?: number | null
    enrolment_period?: number | null
    enrolment_period_date?: string | null
    exclude_from_local_holds_priority?: boolean | null
    force_password_reset_when_set_by_staff?: boolean
    hide_lost_items?: boolean
    lower_age_limit?: boolean | null
    min_password_length?: number | null
    name?: string | null
    no_issues_charge?: number | null
    no_issues_charge_guarantees?: number | null
    no_issues_charge_guarantors_with_guarantees?: number | null
    overdue_notice_required?: boolean | null
    password_expiry_days?: number | null
    patron_category_id: string
    require_strong_password?: boolean | null
    reset_password?: boolean | null
    self_renewal_availability_start?: number | null
    self_renewal_enabled?: boolean
    self_renewal_failure_message?: string | null
    self_renewal_fines_block?: number | null
    self_renewal_if_expired?: number | null
    self_renewal_information_message?: string | null
    upper_age_limit?: number | null
  }
  patron_extended_attribute: {
    extended_attribute_id?: number
    type: string
    value: string | null
  }
  patron_self_renewal: {
    confirmation_sent?: Array<unknown> | null
    expiry_date?: string | null
    patron?: Record<string, unknown>
    self_renewal_settings?: Record<string, unknown> | null
  }
  paymentMethod: "BankTransfer" | "CreditCard" | "DebitCard" | "EFTS" | "IBS" | "IIBS" | "IFLAVoucher" | "IFM" | "LAPS" | "Paypal"
  physicalAddress: {
    country?: Schemas["schemeValuePair"]
    line1?: string | null
    line2?: string | null
    locality?: string | null
    postalCode?: string | null
    region?: Schemas["schemeValuePair"]
  }
  preservation_config: {
    permissions?: Record<string, unknown>
    settings?: Record<string, unknown>
  }
  preservation_processing: {
    attributes?: unknown
    letter_code?: string | null
    name: string
    processing_id: number
  }
  preservation_processing_attribute: {
    name: string
    option_source?: string | null
    processing_attribute_id?: number
    processing_id?: number
    type: string
  }
  preservation_train: {
    closed_on?: string | null
    created_on?: string | null
    default_processing?: Record<string, unknown> | null
    default_processing_id?: number | null
    description?: string | null
    name: string
    not_for_loan?: string | null
    received_on?: string | null
    sent_on?: string | null
    train_id: number
  }
  preservation_train_item: {
    added_on?: string | null
    attributes?: Array<unknown> | null
    catalogue_item?: Record<string, unknown> | null
    item_id?: number
    processing_id?: number
    train_id?: number
    train_item_id?: number
    user_train_item_id?: number
  }
  publicationInfo: {
    placeOfPublication?: string | null
    publicationDate?: string | null
    publicationType?: "ArchiveMaterial" | "Article" | "AudioBook" | "Book" | "Chapter" | "ConferenceProc" | "Game" | "GovernmentPubl" | "Image" | "Journal" | "Manuscript" | "Map" | "Movie" | "MusicRecording" | "MusicScore" | "Newspaper" | "Patent" | "Report" | "SoundRecording" | "Thesis"
    publisher?: string | null
    publisherId?: string | null
  }
  quote: {
    displayed_on?: string | null
    quote_id?: number
    source: string
    text: string | null
  }
  reasonForMessage: "RequestResponse" | "StatusRequestResponse" | "RenewResponse" | "CancelResponse" | "StatusChange" | "Notification"
  recall: {
    biblio_id?: number
    completed?: boolean
    completed_date?: string | null
    created_date?: string | null
    expiration_date?: string | null
    item_id?: number | null
    item_level?: boolean
    notes?: string | null
    patron_id?: number
    pickup_library_id?: string | null
    priority?: number | null
    recall_id?: number
    status?: "requested" | "overdue" | "waiting" | "in_transit" | "cancelled" | "expired" | "fulfilled"
    timestamp?: string
    waiting_date?: string | null
  }
  recalls: Array<Schemas["recall"]>
  record_source: {
    can_be_edited?: boolean
    is_system?: boolean
    library_groups?: Array<Schemas["record_source_library_group"]>
    name: string
    record_source_id?: number
    usage_count?: number
  }
  record_source_library_group: {
    library_group_id: number
    title?: string | null
  }
  renewal: {
    checkout_id?: number
    interface?: string | null
    renewal_date?: string
    renewal_id?: number
    renewal_type?: "Automatic" | "Manual" | null
    renewer?: Record<string, unknown> | null
    renewer_id?: number | null
    seen?: boolean
    timestamp?: string
  }
  renewals: Array<Schemas["renewal"]>
  report_job: {
    ended_date?: string | null
    enqueued_date?: string | null
    error_code?: string | null
    error_message?: string | null
    job_id?: number
    patron_id?: number | null
    patron_name?: string | null
    report_id?: number | null
    report_name?: string | null
    row_count?: number | null
    saved_report_id?: number | null
    started_date?: string | null
    status?: string
    type?: string
  }
  request: {
    request: {
      bibliographicInfo: Schemas["bibliographicInfo"]
      billingInfo?: Schemas["billingInfo"]
      header: Schemas["requestHeader"]
      patronInfo?: Schemas["patronInfo"]
      publicationInfo?: Schemas["publicationInfo"]
      requestedDeliveryInfo?: Array<Schemas["requestedDeliveryInfo"]>
      requestingAgencyInfo?: Schemas["requestingAgencyInfo"]
      serviceInfo: Schemas["serviceInfo"]
      supplierInfo?: Array<Schemas["supplierInfo"]>
    }
  }
  requestConfirmation: {
    requestConfirmation: {
      confirmationHeader: Schemas["confirmationHeader"]
      errorData?: Array<Schemas["errorData"]>
    }
  }
  requestHeader: {
    consortialId?: Schemas["agencyId"]
    multipleItemRequestId?: string | null
    requestingAgencyAuthentication?: Schemas["requestingAgencyAuthentication"]
    requestingAgencyId: Schemas["agencyId"]
    requestingAgencyRequestId: string
    supplyingAgencyId?: Schemas["agencyId"]
    timestamp: string
  }
  requestSubType: "BookingRequest" | "MultipleItemRequest" | "PatronRequest" | "TransferRequest" | "SupplyingLibrarysChoice"
  requestType: "New" | "Retry" | "Reminder"
  requestedDeliveryInfo: {
    address?: Schemas["address"]
    courierName?: Schemas["courierName"]
    deliveryMethod?: Schemas["deliveryMethod"]
    sortOrder?: number | null
  }
  requestingAgencyAuthentication: {
    accountId?: string | null
    securityCode?: string | null
  }
  requestingAgencyInfo: {
    address?: Array<Schemas["address"]>
    contactName?: string | null
    name?: string | null
  }
  requestingAgencyMessage: {
    requestingAgencyMessage: {
      action: Schemas["action"]
      header: Schemas["requestingAgencyMessageHeader"]
      note?: string | null
    }
  }
  requestingAgencyMessageConfirmation: {
    requestingAgencyMessageConfirmation: {
      action?: Schemas["action"]
      confirmationHeader: Schemas["confirmationHeader"]
      errorData?: Array<Schemas["errorData"]>
    }
  }
  requestingAgencyMessageHeader: {
    consortialId?: Schemas["agencyId"]
    requestingAgencyAuthentication?: Schemas["requestingAgencyAuthentication"]
    requestingAgencyId: Schemas["agencyId"]
    requestingAgencyRequestId: string
    supplyingAgencyId: Schemas["agencyId"]
    supplyingAgencyRequestId?: string | null
    timestamp: string
  }
  retryInfo: {
    courierName?: Array<Schemas["courierName"]>
    deliveryMethod?: Array<Schemas["deliveryMethod"]>
    edition?: Array<string | null>
    itemFormat?: Array<Schemas["itemFormat"]>
    loanCondition?: Array<Schemas["loanCondition"]>
    offeredCosts?: Array<Schemas["costs"]>
    paymentMethod?: Array<Schemas["paymentMethod"]>
    retryAfter?: string | null
    retryBefore?: string | null
    serviceLevel?: Array<Schemas["serviceLevel"]>
    serviceType?: Schemas["serviceType"]
    volume?: Array<string | null>
  }
  returnInfo: {
    name?: string | null
    physicalAddress?: Schemas["physicalAddress"]
    returnAgencyId?: Schemas["agencyId"]
  }
  return_claim: {
    claim_id?: number
    created_by?: number | null
    created_on?: string | null
    issue_id?: number | null
    item_id?: number
    notes?: string | null
    old_issue_id?: number | null
    patron_id?: number
    resolution?: string | null
    resolved_by?: number | null
    resolved_on?: string | null
    updated_by?: number | null
    updated_on?: string | null
  }
  rota: {
    active: boolean
    cyclical: boolean
    description: string | null
    rota_id?: number
    title: string
  }
  running_report: {
    patron_id?: number | null
    patron_name?: string | null
    process_id?: number
    report_id?: number | null
    report_name?: string | null
    run_type?: "foreground" | "background"
    seconds?: number | null
  }
  schemeValuePair: string
  search_filter: {
    limits?: string | null
    name: string
    opac?: boolean | null
    query?: string | null
    search_filter_id?: number
    staff_client?: boolean | null
  }
  serviceInfo: {
    anyEdition?: Schemas["yesNo"]
    copyrightCompliance?: Schemas["schemeValuePair"]
    endDate?: string | null
    itemFormat?: Array<Schemas["itemFormat"]>
    loanCondition?: Array<Schemas["loanCondition"]>
    needBeforeDate?: string | null
    note?: string | null
    requestSubType?: Array<Schemas["requestSubType"]>
    requestType?: Schemas["requestType"]
    requestingAgencyPreviousRequestId?: string | null
    serviceLevel?: Array<Schemas["serviceLevel"]>
    serviceType: Schemas["serviceType"]
    startDate?: string | null
  }
  serviceLevel: "Express" | "Normal" | "Rush" | "SecondaryMail" | "Standard" | "Urgent"
  serviceType: "Copy" | "Loan" | "CopyOrLoan"
  shippingInfo: {
    courierName?: Schemas["courierName"]
    insurance?: Schemas["yesNo"]
    insuranceCosts?: Array<Schemas["costs"]>
    insuranceThirdParty?: Schemas["yesNo"]
    thirdPartyName?: string | null
    trackingId?: Array<string | null>
  }
  sip2_account: {
    ae_field_template?: string | null
    aj_field_template?: string | null
    allow_additional_materials_checkout?: boolean | null
    allow_empty_passwords?: boolean | null
    allow_fields?: string | null
    av_field_template?: string | null
    blocked_item_types?: string | null
    checked_in_ok?: boolean | null
    convert_nonprinting_characters?: string | null
    cr_item_field?: string | null
    ct_always_send?: boolean | null
    custom_item_fields?: Array<unknown> | null
    custom_patron_fields?: Array<unknown> | null
    cv_send_00_on_success?: boolean | null
    cv_triggers_alert?: boolean | null
    da_field_template?: string | null
    delimiter?: string | null
    disallow_overpayment?: boolean | null
    encoding?: string | null
    error_detect?: boolean | null
    format_due_date?: boolean | null
    hide_fields?: string | null
    holds_block_checkin?: boolean | null
    holds_get_captured?: boolean | null
    inhouse_item_types?: string | null
    inhouse_patron_categories?: string | null
    institution?: Record<string, unknown> | null
    item_fields?: Array<unknown> | null
    login_id: string
    lost_block_checkout?: number | null
    lost_block_checkout_value?: number | null
    lost_status_for_missing?: number | null
    overdues_block_checkout?: boolean | null
    patron_attributes?: Array<unknown> | null
    patron_branchcode_in_ao?: boolean | null
    payment_type_writeoff?: string | null
    prevcheckout_block_checkout?: boolean | null
    register_id?: number | null
    screen_msg_regexs?: Array<unknown> | null
    seen_on_item_information?: string | null
    send_patron_home_library_in_af?: boolean | null
    show_checkin_message?: boolean | null
    show_outstanding_amount?: boolean | null
    sip_account_id: number
    sip_institution_id?: number
    sort_bin_mappings?: Array<unknown> | null
    system_preference_overrides?: Array<unknown> | null
    terminator?: "CR" | "CRLF" | null
  }
  sip2_institution: {
    checkin?: boolean
    checkout?: boolean
    implementation?: string
    name: string
    offline?: boolean
    renewal?: boolean
    retries?: number
    sip_institution_id: number
    status_update?: boolean
    timeout?: number
  }
  sip2_system_preference_override: {
    sip_system_preference_override_id: number
    value: string
    variable: string
  }
  smtp_server: {
    debug?: boolean
    host?: string
    is_default?: boolean
    name: string
    password?: string | null
    port?: number
    smtp_server_id?: number
    ssl_mode?: "disabled" | "ssl" | "starttls"
    timeout?: number
    user_name?: string | null
  }
  status: "RequestReceived" | "ExpectToSupply" | "WillSupply" | "Loaned" | "Overdue" | "Recalled" | "RetryPossible" | "Unfilled" | "HoldReturn" | "ReleaseHoldReturn" | "CopyCompleted" | "LoanCompleted" | "CompletedWithoutReturn" | "Cancelled"
  statusInfo: {
    dueDate?: string | null
    expectedDeliveryDate?: string | null
    lastChange?: string
    status?: Schemas["status"]
  }
  suggestion: {
    _strings?: Record<string, unknown> | null
    accepted_by?: number | null
    accepted_date?: string | null
    archived?: boolean | null
    author?: string | null
    biblio_id?: number | null
    budget_id?: number | null
    collection_title?: string | null
    copyright_date?: number | null
    currency?: string | null
    fund?: Record<string, unknown> | null
    isbn?: string | null
    item_price?: number | null
    item_type?: string | null
    last_modifier?: Record<string, unknown> | null
    last_status_change_by?: number | null
    last_status_change_date?: string | null
    library?: Record<string, unknown> | null
    library_id?: string | null
    managed_by?: number | null
    managed_date?: string | null
    manager?: Record<string, unknown> | null
    note?: string | null
    patron_reason?: string | null
    publication_place?: string | null
    publication_year?: string | null
    publisher_code?: string | null
    quantity?: string | null
    reason?: string | null
    rejected_by?: number | null
    rejected_date?: string | null
    staff_note?: string | null
    status?: string
    suggested_by?: number | null
    suggester?: Record<string, unknown> | null
    suggestion_date?: string
    suggestion_id?: number
    timestamp?: string | null
    title?: string | null
    total_price?: string | null
    volume_desc?: string | null
  }
  supplierInfo: {
    availabilityNote?: string | null
    bibliographicRecordId?: Schemas["bibliographicRecordId"]
    callNumber?: string | null
    sortOrder?: number | null
    summaryHoldings?: string | null
    supplierCode?: Schemas["agencyId"]
    supplierDescription?: string | null
  }
  supplyingAgencyMessage: {
    supplyingAgencyMessage: {
      deliveryInfo?: Schemas["deliveryInfo"]
      header: Schemas["supplyingAgencyMessageHeader"]
      messageInfo: Schemas["messageInfo"]
      retryInfo?: Schemas["retryInfo"]
      returnInfo?: Schemas["returnInfo"]
      shippingInfo?: Schemas["shippingInfo"]
      statusInfo: Schemas["statusInfo"]
    }
  }
  supplyingAgencyMessageConfirmation: {
    supplyingAgencyMessageConfirmation: {
      confirmationHeader: Schemas["confirmationHeader"]
      errorData?: Array<Schemas["errorData"]>
      reasonForMessage?: Schemas["reasonForMessage"]
    }
  }
  supplyingAgencyMessageHeader: {
    requestingAgencyId: Schemas["agencyId"]
    requestingAgencyRequestId: string
    supplyingAgencyId: Schemas["agencyId"]
    supplyingAgencyRequestId?: string | null
    timestamp: string
  }
  syspref: {
    explanation?: string | null
    options?: string | null
    type?: string | null
    value: string
    variable: string
  }
  ticket: {
    _strings?: Record<string, unknown> | null
    assignee?: Record<string, unknown> | null
    assignee_id?: number | null
    biblio?: Record<string, unknown> | null
    biblio_id?: number
    body: string
    reported_date?: string | null
    reporter?: Record<string, unknown> | null
    reporter_id?: number
    resolved_date?: string | null
    resolver?: Record<string, unknown> | null
    resolver_id?: number | null
    source: "catalog"
    status?: string | null
    ticket_id?: number
    title: string
    updates_count?: number | null
  }
  ticket_update: {
    assignee?: Record<string, unknown> | null
    assignee_id?: number | null
    date?: string | null
    message: string
    public: boolean
    status?: string | null
    ticket_id?: number
    update_id?: number
    user?: Record<string, unknown> | null
    user_id?: number
  }
  transfer: {
    arrived_date?: string | null
    cancellation_date?: string | null
    cancellation_reason?: string | null
    comments?: string | null
    from_library?: Record<string, unknown>
    from_library_id?: string
    item?: Record<string, unknown>
    item_id?: number
    reason?: string | null
    requested_date?: string
    sent_date?: string | null
    to_library?: Record<string, unknown>
    to_library_id?: string
    transfer_id?: number
  }
  transfer_limit: {
    collection_code?: string | null
    from_library_id: string
    item_type?: string | null
    limit_id?: number
    to_library_id: string
  }
  vendor: {
    _strings?: Record<string, unknown> | null
    accountnumber?: string | null
    active?: boolean | null
    address1?: string | null
    address2?: string | null
    address3?: string | null
    address4?: string | null
    aliases?: Array<Schemas["vendor_alias"]>
    baskets?: Array<unknown>
    baskets_count?: number | null
    contacts?: Array<unknown>
    contracts?: Array<unknown>
    deliverytime?: number | null
    discount?: number | null
    extended_attributes?: Array<Schemas["extended_attribute_value"]>
    external_id?: string | null
    fax?: string | null
    gst?: boolean | null
    id?: number
    interfaces?: Array<unknown>
    invoice_currency?: string | null
    invoice_includes_gst?: boolean | null
    invoices?: Array<unknown>
    invoices_count?: number | null
    list_currency?: string | null
    list_includes_gst?: boolean | null
    name: string
    notes?: string | null
    payment_method?: string | null
    phone?: string | null
    postal?: string | null
    subscriptions_count?: number | null
    tax_rate?: number | null
    type?: string | null
    url?: string | null
  }
  vendor_alias: {
    alias: string
    vendor_alias_id?: number
    vendor_id?: number
  }
  vendor_interface: {
    account_email?: string
    login?: string
    name?: string
    notes?: string
    password?: string
    type?: string
    uri?: string
    vendor_id?: number
    vendor_interface_id?: number
  }
  vendor_issue: {
    _strings?: Record<string, unknown> | null
    ended_on?: string | null
    issue_id?: number
    notes?: string | null
    started_on?: string | null
    type?: string | null
    vendor_id?: number
  }
  vendors_config: {
    currencies?: Array<unknown>
    edifact?: boolean
    erm_module?: boolean
    gst_values?: Array<unknown>
    marc_orders?: boolean
    permissions?: Record<string, unknown>
  }
  yesNo: "Y" | "N"
}
