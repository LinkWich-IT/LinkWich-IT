const DEFAULT_EMPRESA = "LinkWich-IT System & Networking Solution";
const DEFAULT_CORREO_EMPRESA = "jhernandez@linkwich-it.com";
const DEFAULT_TELEFONO_EMPRESA = "+52 624 185 6134";
const DEFAULT_SITIO_EMPRESA = "www.linkwich-it.com";
const DEFAULT_CIUDAD_EMPRESA = "San José del Cabo, B.C.S.";
const DEFAULT_MONEDA = "MXN";
const DEFAULT_ANTICIPO = 60;
const DEFAULT_METODO_PAGO_PARCIALIDADES = "PPD";
const DEFAULT_METODO_PAGO_UNICO = "PUE";


const I18N = {
  es: {
    unitPiece: "Pieza",
    unitMeter: "Metro",
    unitLinearMeter: "Metro lineal",
    unitLot: "Lote",
    unitSet: "Juego",
    unitService: "Servicio",
    unitKilogram: "Kilogramo",
    unitOther: "Otro",
    unitHour: "Hora",
    unitDay: "Día",
    unitArea: "Metro cuadrado",
    unitVolume: "Metro cúbico",
    pdfImageLayout: "Distribución en el PDF",
    pdfImageSingle: "Una imagen por fila",
    pdfImagePair: "Dos imágenes por fila",
    pdfImageAlignment: "Alineación",
    pdfImageLeft: "Izquierda",
    pdfImageCenter: "Centrada",
    pdfImageRight: "Derecha",
    pdfImagesHeading: "Imágenes del PDF",
    pdfImagesHelp: "Agrega imágenes JPG, PNG o WebP. Arrastra la esquina de cada imagen para ajustar su tamaño.",
    pdfImageSelect: "Seleccionar imágenes",
    pdfImageTitle: "Título (opcional)",
    pdfImageDescription: "Descripción (opcional)",
    pdfImageResize: "Ajustar tamaño arrastrando o con las flechas izquierda y derecha",
    pdfImageLoadError: "No se pudieron cargar {n} imágenes.",
    moveConceptHelp: "Arrastra el número para mover el concepto. Con el teclado, usa las flechas arriba y abajo.",
    draftStorageError: "No se pudo guardar el borrador. Si agregaste muchas imágenes, retira algunas e inténtalo de nuevo.",
    supplierCost: "Costo unitario sin IVA", supplierVat: "IVA mayorista (%)", profitMarkup: "Ganancia (%)",
    showDepositPdf: "Mostrar cuadro de anticipo en PDF", showDepositPdfHelp: "Solo cambia la presentación del PDF; no modifica los importes ni las notas.",
    profitUnitPreview: "Ganancia/u: {amount}", profitLinePreview: "Ganancia concepto: {amount}", profitTotal: "Ganancia total por porcentajes", profitTotalHelp: "Interno · antes de descuentos, RESICO e IVA al cliente.", pdfSubtotal: "Subtotal",
    salesUnitPreview: "Venta base: {amount}", supplierPricingHelp: "Uso interno: captura el costo unitario sin IVA, el IVA del mayorista (0–100%) y la ganancia sobre el costo con IVA. La venta base se calcula antes de descuentos, RESICO e IVA al cliente. El Excel editable conserva estas columnas y permite restaurarlas. El PDF y el Excel de formato anterior no incluyen los costos del mayorista.",
    supplierPricingInvalid: "Revisa IVA mayorista y ganancia en los conceptos #{rows}. El IVA debe estar entre 0 y 100% y la ganancia debe ser un porcentaje no negativo y finito.",
    quoteMode: "Modalidad de cotización", quoteNormal: "Cotización estándar", quoteConstruction: "Cotización para constructoras / catálogo de obra",
    quoteModeHelp: "El modo estándar conserva sus funciones actuales.", constructionSettings: "Catálogo de obra y prorrateos internos",
    constructionIntro: "Conserva partidas, unidades y cantidades del catálogo original. Los cargos internos se integran al precio unitario; el cliente no ve RESICO ni misceláneos separados.",
    catalogDetails: "Subtítulo, nota, entrega, stock y garantía", catalogSection: "Subtítulo / sección", catalogNote: "Nota después de partida", catalogDelivery: "Entrega estimada", catalogStock: "Stock disponible", catalogWarranty: "Garantía",
    catalogReference: "Referencia de catálogo / concurso", catalogItem: "Partida", unit: "Unidad",
    indirectBase: "Bolsa de indirectos / misceláneos ($)", indirectMarkup: "Incremento de bolsa (%)",
    indirectExample: "Ejemplo: $20,000 más 15% = $23,000 a distribuir.", indirectTotal: "Bolsa total a prorratear",
    resicoAmountBuilder: "RESICO estimado a prorratear", allocationStatus: "Estado de asignaciones",
    resicoMethod: "Distribuir RESICO", indirectMethod: "Distribuir indirectos",
    allocationProportional: "Proporcional al valor de las partidas", allocationEqual: "En partes iguales",
    allocationManual: "Porcentajes manuales (total 100%)",
    distributionSelectHelp: "Marca las partidas que recibirán cada cargo. Puedes excluir Cisco, equipos u otras partidas. En modo manual, captura porcentajes que sumen 100%.",
    selectAllResico: "Marcar todas para RESICO", selectAllIndirects: "Marcar todas para indirectos",
    clearAllocations: "Limpiar asignaciones", applyResico: "RESICO", resicoShare: "% RESICO",
    applyIndirect: "Indirectos", indirectShare: "% Indirectos", amountIntegrated: "Incremento estimado",
    exportInternal: "Exportar Excel de control interno", privateExportNote: "El Excel editable es de uso interno y conserva los datos de la cotización, incluidas las imágenes del PDF y sus ajustes.",
    allocationZeroDiscount: "No se pueden integrar cargos con 100% de descuento general. Ajusta el descuento antes de exportar.",
    allocationReady: "Correcto", allocationUnselected: "Selecciona al menos una partida para {cargo}.",
    allocationIncorrect: "Los porcentajes de {cargo} deben sumar 100%. Actualmente suman {sum}%.",
    exportBlocked: "Revisa las asignaciones antes de exportar:\n{issues}",
    resicoMixedConfirm: "El RESICO estimado de {amount} se integrará en {count} partida(s). No se mostrará como impuesto separado. ¿Continuar?",
    constructionPdfUnit: "Unid.", constructionModeDescription: "Catálogo de obra", constructionFileName: "Catalogo_Obra",
    catalogRefLabel: "Catálogo", noConstructionCharges: "Sin cargos para distribuir",
    pageTitle: "LinkWich-IT | Cotizador Profesional",
    actions: "Acciones", new: "Nuevo", addItem: "Agregar concepto", generatePdf: "Generar PDF",
    pdfLanguage: "Idioma del PDF", pdfCurrent: "Igual que la interfaz", pdfSpanish: "Español",
    pdfEnglish: "Solo English", pdfBoth: "Español + English (2 PDF)",
    pdfChooseFormat: "Selecciona una opción",
    pdfBothHelp: "Para descargar ambos, selecciona Español + English y después pulsa Generar PDF.",
    exportExcel: "Exportar Excel editable (interno)", exportLegacyExcel: "Exportar Excel (formato anterior)", saveDraft: "Guardar borrador", loadDraft: "Cargar borrador",
    importExcel: "Importar Excel", summary: "Resumen", items: "Conceptos", netSubtotal: "Subtotal neto",
    itemDiscountShort: "Desc. conceptos", vat: "IVA", total: "Total", professionalQuoter: "Cotizador Profesional",
    subtitle: "Genera cotizaciones ejecutivas para tus clientes", language: "Idioma", webVersion: "Versión Web",
    companyData: "Datos de la empresa", company: "Empresa", email: "Correo", phone: "Teléfono",
    website: "Sitio web", city: "Ciudad", currency: "Moneda", fxRateLabel: "Tipo de cambio: 1 USD = MXN", fxLookup: "Consultar hoy",
    fxCurrencyHint: "Los precios base en MXN están protegidos: al cambiar a USD solo se actualiza el precio mostrado.",
    fxDisclaimer: "Referencia orientativa, no cotización bancaria ni tipo FIX de Banxico. En USD, modificar la tasa recalcula los precios desde su base MXN protegida, sin acumular redondeos.",
    fxSourceLink: "Fuente: Frankfurter (bancos centrales)",
    fxMissing: "Captura un tipo de cambio válido o consulta el último disponible para convertir MXN y USD.",
    fxManual: "Tipo de cambio manual: 1 USD = {rate} MXN. Los conceptos en USD se actualizan al confirmar el cambio.",
    fxLatest: "Referencia publicada el {date}: 1 USD = {rate} MXN.",
    fxCached: "Última referencia guardada ({date}): 1 USD = {rate} MXN. Puedes actualizarla.",
    fxLoading: "Consultando la tasa de referencia disponible…",
    fxOffline: "No se pudo consultar la tasa en línea. Se conserva el valor existente; puedes editarlo manualmente.",
    fxInvalid: "El tipo de cambio debe ser mayor a 0 y menor que 1,000 MXN por USD.",
    fxPrevent: "No se cambió la moneda. Primero establece un tipo de cambio válido (1 USD = MXN).",
    fxImported: "El Excel contiene importes en {currency}; se convertirán los conceptos existentes antes de importar.",
    fxPdfText: "Tipo de cambio de referencia utilizado: 1 USD = {rate} MXN.",
    fxExcelRate: "TIPO CAMBIO (MXN POR USD)", fxExcelDate: "FECHA TIPO CAMBIO", fxExcelSource: "ORIGEN TIPO CAMBIO",
    quoteData: "Datos de la cotización",
    folio: "Folio", date: "Fecha", validityDays: "Vigencia (días)", serviceType: "Tipo de servicio",
    serviceNetworkMonitoring: "Monitoreo de red", serviceVideoSurveillance: "Videovigilancia",
    serviceNetworking: "Networking", serviceImplementation: "Implementación",
    serviceTechnicalSupport: "Soporte técnico", serviceConsulting: "Consultoría", serviceOther: "Otro",
    clientData: "Datos del cliente", clientCompany: "Cliente / Empresa", contact: "Contacto",
    clientCompanyPlaceholder: "Nombre del cliente o empresa", contactPlaceholder: "Nombre del contacto",
    clientEmailPlaceholder: "correo@cliente.com", phonePlaceholder: "+52 ...",
    projectSubject: "Proyecto / Asunto", projectPlaceholder: "Ej. Implementación de videovigilancia",
    projectLocation: "Ubicación del proyecto", locationPlaceholder: "Ej. Los Cabos, B.C.S.",
    item: "Concepto", quantity: "Cantidad", unitPrice: "Precio Unitario", discountShortPct: "Desc. %",
    amount: "Importe", action: "Acción", commercialTerms: "Condiciones comerciales", vatPct: "IVA (%)",
    generalDiscountPct: "Descuento general (%)", automaticResicoPct: "RESICO automático (%)",
    resicoRateMethod: "Modo de tasa RESICO", resicoRateAutomatic: "Automático (tabla RESICO)",
    resicoRateManual: "Manual (editable)", resicoEffectiveRate: "RESICO aplicado (%)",
    resicoRateMethodHelp: "En automático se actualiza según la base; en manual puedes cambiar el porcentaje. El ajuste es una estimación comercial, no una tasa fiscal oficial.",
    resicoRateManualInvalid: "La tasa manual debe ser un número entre 0 y 99.99, con máximo dos decimales. Corrige el porcentaje antes de exportar.",
    resicoRateManualDetail: "Tasa manual; sugerencia automática {rate}%",
    resicoHelp: "Se calcula sobre la base antes de IVA y se integra al precio. No aparece como impuesto en el PDF.",
    resicoTable: "Tabla RESICO", monthly: "Mensual", annual: "Anual",
    standardResicoColumn: "RESICO asignado ($)", standardResicoMethod: "Distribución de RESICO (estándar)",
    standardResicoSingle: "Un concepto (original)", standardResicoManual: "Importes manuales ($)",
    standardResicoMethodHelp: "Marca los conceptos incluidos en la nueva columna. En modo manual puedes modificar el importe total asignado a cada uno.",
    standardResicoBalance: "Control de RESICO", standardResicoBalanceHelp: "Los importes son totales por concepto, no por unidad. El PDF y los precios finales incluyen el prorrateo sin mostrar esta columna.",
    standardResicoCorrect: "Asignación completa: {assigned} de {total}, en {count} concepto(s).",
    standardResicoMissing: "Faltan por asignar {amount}. Asignado {assigned} de {total}.",
    standardResicoExcess: "Excede el RESICO calculado por {amount}. Asignado {assigned} de {total}.",
    standardResicoSelect: "Marca por lo menos un concepto válido para repartir el RESICO.",
    standardResicoInvalid: "No se puede asignar RESICO a un concepto con cantidad cero o descuento del 100%.",
    standardResicoZeroDiscount: "Con descuento general del 100% no es posible integrar un cargo de RESICO.",
    standardResicoNonNegative: "Ingresa importes válidos mayores o iguales a cero y con máximo dos decimales.",
    standardResicoExportBlocked: "Corrige la distribución de RESICO antes de generar el archivo:\n{issues}",
    standardResicoPdfConfirm: "Se integrará RESICO por {amount} en {count} concepto(s), sin mostrarlo como impuesto separado en el PDF. ¿Continuar?",
    applyResicoToItem: "Cargar RESICO en concepto",
    resicoItemHelp: "Si hay varios conceptos, aquí eliges dónde se integrará internamente antes de imprimir.",
    suggestedDepositPct: "Anticipo (%)",
    depositHelp: "Por defecto 60%. Si colocas 100%, se considera pago único.",
    paymentMethod: "Método de pago", paymentTerms: "Forma de pago", notes: "Notas",
    notesPlaceholder: "Escribe observaciones, alcances, restricciones o notas importantes.",
    termsConditions: "Términos y condiciones", subtotalBeforeDiscounts: "Subtotal antes de descuentos",
    itemDiscount: "Descuento por conceptos", generalDiscount: "Descuento general",
    estimatedTotalDiscount: "Descuento total estimado", integratedResico: "RESICO estimado integrado",
    appliedTo: "Cargado en", clientTotal: "Total cliente", estimatedNetAfterResico: "Neto estimado después RESICO",
    defaultPaymentTerms: "Únicamente mediante transferencia bancaria.",
    defaultTerms: "La presente cotización tiene vigencia conforme al periodo indicado. Los tiempos de entrega pueden variar según disponibilidad. No incluye trabajos adicionales no especificados.",
    defaultProfessionalService: "Servicio profesional", descriptionPlaceholder: "Descripción del concepto o servicio",
    delete: "Eliminar", itemN: "Concepto #{n}", noItems: "Sin conceptos", noDescription: "Sin descripción",
    currencyUSD: "dólares estadounidenses (USD)", currencyMXN: "pesos mexicanos (MXN)",
    singlePayment100: "Pago único 100%", depositOf: "Anticipo del {percent}%",
    paymentSingleDescription: "Pago en una sola exhibición", paymentInstallmentsDescription: "Pago en parcialidades o diferido",
    with100Single: "Con 100%, se considera pago único por {total}.",
    depositBalanceDetail: "{deposit}. Saldo pendiente: {balance}. Liquidación del saldo contra entrega.",
    monthlyTable: "tabla mensual", annualTable: "tabla anual", baseBeforeVat: "Base sin IVA",
    rate: "tasa", integratedInto: "se integra en", importantResico: " Importante: el monto excede el límite de RESICO; valida con tu contador.",
    approxItemDiscount: "equivale aprox. al {percent}% del subtotal", approxGlobalDiscount: "aprox. {percent}% global",
    draftSaved: "Borrador guardado correctamente.", noDraft: "No hay borrador guardado.", draftLoaded: "Borrador cargado correctamente.",
    importMissingSheets: "El archivo no contiene hojas 'Resumen'/'Summary' o 'Conceptos'/'Items'. Usa el mismo formato exportado por el cotizador.",
    importSuccess: "Excel importado correctamente. Los datos existentes se conservaron y los conceptos se agregaron a la cotización actual.",
    excelReadError: "No se pudo leer el archivo Excel.", logoLoadError: "No se pudo cargar la imagen del logo: {src}",
    beforePrint: "Antes de imprimir:", resicoWillIntegrate: "El RESICO estimado de {amount} se integrará internamente al concepto #{number}:",
    resicoNotSeparate: "No aparecerá como impuesto separado en el PDF. ¿Deseas continuar?",
    pdfError: "Ocurrió un error al generar el PDF. Revisa que exista assets/logo-pdf.png",
    clearConfirm: "¿Deseas limpiar la cotización actual?", page: "Página", of: "de",
    quoteTitle: "COTIZACIÓN", expires: "Expira", days: "días", clientInfoTitle: "DATOS DEL CLIENTE",
    client: "Cliente", project: "Proyecto", location: "Ubicación", serviceTypePdf: "Tipo de servicio",
    suggestedDeposit: "ANTICIPO", balanceDue: "Saldo pendiente", balancePaymentTiming: "Liquidación del saldo contra entrega", fullQuotePayment: "Pago total de la cotización",
    method: "Método", financialSummary: "RESUMEN FINANCIERO", grossSubtotal: "Subtotal bruto",
    itemDiscountPdf: "Desc. conceptos", generalDiscountShort: "Desc. general", totalDiscountPdf: "Desc. total",
    paymentTermsTitle: "FORMA DE PAGO", termsTitle: "TÉRMINOS Y CONDICIONES", notesTitle: "NOTAS",
    allPricesClause: "Todos los precios están expresados en {currency} e incluyen IVA, salvo que se indique lo contrario.",
    commercialNotesAssistant: "Asistente de notas comerciales",
    commercialNotesAssistantTitle: "Genera condiciones sin escribirlas desde cero",
    commercialNotesAssistantHelp: "Selecciona el tipo de suministro, el plazo y las condiciones aplicables. Después puedes editar el texto antes de agregarlo a Notas.",
    supplyType: "Tipo de suministro", supplyService: "Servicio", supplyMaterial: "Material",
    supplyEquipment: "Equipamiento", supplyMixed: "Material, equipamiento y servicios",
    estimatedDelivery: "Tiempo estimado de entrega", deliveryUnit: "Unidad del plazo",
    businessDays: "Días hábiles", calendarDays: "Días naturales", weeks: "Semanas",
    quickConditions: "Condiciones que deseas incluir",
    noCancellationTitle: "Pedido no cancelable", noCancellationHelp: "Aplica cuando el material o equipo ya fue solicitado.",
    availabilityTitle: "Entrega sujeta a disponibilidad", availabilityHelp: "Considera fabricante, distribuidor y transporte.",
    civilWorksTitle: "No incluye obra civil", civilWorksHelp: "Excluye albañilería, resanes, pintura y adecuaciones.",
    extraWorksTitle: "Trabajos adicionales por separado", extraWorksHelp: "Lo no especificado requiere autorización y cotización.",
    warrantyTitle: "Garantía de fabricante", warrantyHelp: "Sujeta a políticas y diagnóstico del fabricante.",
    installationScopeTitle: "Instalación limitada al alcance", installationScopeHelp: "Solo incluye instalación o configuración expresamente indicada.",
    commercialNotesPreview: "Vista previa editable",
    commercialNotesPreviewPlaceholder: "Aquí se generarán las condiciones seleccionadas.",
    commercialNotesPreviewHelp: "Puedes corregir, eliminar o agregar texto antes de enviarlo al campo Notas.",
    regenerateNotes: "Regenerar vista previa", appendToNotes: "Agregar a Notas", replaceNotes: "Reemplazar Notas",
    commercialConditionsHeading: "CONDICIONES COMERCIALES — {type}",
    deliveryClause: "Tiempo estimado de entrega: {days} {unit}, contado a partir de la confirmación del pedido y de la recepción del anticipo correspondiente.",
    executionClause: "Tiempo estimado para programar o ejecutar el servicio: {days} {unit}, contado a partir de la autorización y de la recepción del anticipo correspondiente.",
    noCancellationGoodsClause: "Una vez confirmado el pedido y solicitados los materiales o equipos, la orden no podrá cancelarse ni estará sujeta a devolución, salvo autorización expresa por escrito.",
    noCancellationServiceClause: "Una vez autorizado el servicio y asignados recursos o fechas de ejecución, cualquier cancelación o reprogramación quedará sujeta a revisión y a los costos ya generados.",
    availabilityClause: "Los tiempos de entrega están sujetos a disponibilidad del fabricante o distribuidor, transporte y condiciones ajenas a LinkWich-IT.",
    civilWorksClause: "No se incluyen trabajos de obra civil, albañilería, pintura, resanes, canalizaciones, alimentación eléctrica ni adecuaciones físicas, salvo que se indiquen expresamente en los conceptos.",
    extraWorksClause: "Cualquier suministro, instalación, configuración o trabajo no especificado en esta cotización se cotizará por separado y requerirá autorización previa del cliente.",
    warrantyClause: "La garantía de materiales y equipos será la ofrecida por el fabricante y estará sujeta a sus políticas, diagnóstico y condiciones de uso.",
    serviceWarrantyClause: "La garantía del servicio se limita a correcciones directamente relacionadas con el alcance ejecutado; no cubre fallas de terceros, infraestructura existente ni modificaciones posteriores.",
    installationScopeClause: "La instalación, configuración, puesta en marcha y capacitación se incluyen únicamente cuando estén indicadas expresamente en los conceptos y alcances de esta cotización.",
    notesAdded: "Condiciones agregadas al campo Notas.", notesReplaced: "El campo Notas fue reemplazado con la vista previa.",
    notesAlreadyIncluded: "Estas condiciones ya están incluidas en Notas.", emptyCommercialPreview: "La vista previa está vacía.",
    replaceNotesConfirm: "¿Deseas reemplazar todo el contenido actual del campo Notas?",
    quoteFilePrefix: "Cotizacion", noFolio: "sin_folio", summarySheet: "Resumen", itemsSheet: "Conceptos",
    taxableNone: "Sin base gravable", resicoExceeds: "Excede $3,500,000; validar RESICO con contador",
    limitMonthly25: "Hasta $25,000 mensual", limitMonthly50: "Hasta $50,000 mensual",
    limitMonthly83333: "Hasta $83,333.33 mensual", limitMonthly208333: "Hasta $208,333.33 mensual",
    limitMonthly3500000: "Hasta $3,500,000 mensual", limitAnnual300: "Hasta $300,000 anual",
    limitAnnual600: "Hasta $600,000 anual", limitAnnual1000: "Hasta $1,000,000 anual",
    limitAnnual2500: "Hasta $2,500,000 anual", limitAnnual3500: "Hasta $3,500,000 anual"
  },
  en: {
    catalogDetails: "Section, note, delivery, stock and warranty", catalogSection: "Section / subtitle", catalogNote: "Note after item", catalogDelivery: "Est. delivery", catalogStock: "Available stock", catalogWarranty: "Warranty",
    unitPiece: "Piece",
    unitMeter: "Meter",
    unitLinearMeter: "Linear meter",
    unitLot: "Lot",
    unitSet: "Set",
    unitService: "Service",
    unitKilogram: "Kilogram",
    unitOther: "Other",
    unitHour: "Hour",
    unitDay: "Day",
    unitArea: "Square meter",
    unitVolume: "Cubic meter",
    pdfImageLayout: "PDF layout",
    pdfImageSingle: "One image per row",
    pdfImagePair: "Two images per row",
    pdfImageAlignment: "Alignment",
    pdfImageLeft: "Left",
    pdfImageCenter: "Center",
    pdfImageRight: "Right",
    pdfImagesHeading: "PDF images",
    pdfImagesHelp: "Add JPG, PNG or WebP images. Drag the corner of each image to resize it.",
    pdfImageSelect: "Select images",
    pdfImageTitle: "Title (optional)",
    pdfImageDescription: "Description (optional)",
    pdfImageResize: "Resize by dragging or using the left and right arrow keys",
    pdfImageLoadError: "{n} images could not be loaded.",
    moveConceptHelp: "Drag the number to move the item. With the keyboard, use the up and down arrow keys.",
    draftStorageError: "Could not save the draft. If you added many images, remove some and try again.",
    supplierCost: "Unit cost excl. VAT", supplierVat: "Supplier VAT (%)", profitMarkup: "Markup (%)",
    showDepositPdf: "Show deposit box in PDF", showDepositPdfHelp: "Only changes the PDF layout; amounts and notes remain unchanged.",
    profitUnitPreview: "Markup/unit: {amount}", profitLinePreview: "Item markup: {amount}", profitTotal: "Total markup amount", profitTotalHelp: "Internal · before discounts, RESICO and customer VAT.", pdfSubtotal: "Subtotal",
    salesUnitPreview: "Base selling price: {amount}", supplierPricingHelp: "Internal use: enter the unit cost excluding VAT, supplier VAT (0–100%), and markup on cost including VAT. The base selling price is calculated before discounts, RESICO and customer VAT. Editable Excel preserves these columns for restoration. PDF and legacy Excel exclude supplier costs.",
    supplierPricingInvalid: "Check supplier VAT and markup in items #{rows}. VAT must be between 0 and 100%; markup must be a finite, non-negative percentage.",
    quoteMode: "Quotation mode", quoteNormal: "Standard quotation", quoteConstruction: "Construction companies / bill of quantities",
    quoteModeHelp: "Standard mode retains all existing features.", constructionSettings: "Construction catalog and internal allocations",
    constructionIntro: "Keep the original catalog's line numbers, units and quantities. Internal charges are included in unit prices and not broken out for the client.",
    catalogReference: "Catalog / tender reference", catalogItem: "Item code", unit: "Unit",
    indirectBase: "Overhead / miscellaneous allowance ($)", indirectMarkup: "Allowance markup (%)",
    indirectExample: "Example: $20,000 plus 15% = $23,000 to allocate.", indirectTotal: "Total allowance to allocate",
    resicoAmountBuilder: "Estimated RESICO to allocate", allocationStatus: "Allocation status",
    resicoMethod: "Allocate RESICO", indirectMethod: "Allocate overhead",
    allocationProportional: "Proportional to item value", allocationEqual: "Equal portions", allocationManual: "Manual percentages (total 100%)",
    distributionSelectHelp: "Select the catalog items that will receive each charge. Exclude Cisco or other equipment as needed. Manual percentages must total 100%.",
    selectAllResico: "Select all for RESICO", selectAllIndirects: "Select all for overhead", clearAllocations: "Clear selections",
    applyResico: "RESICO", resicoShare: "% RESICO", applyIndirect: "Overhead", indirectShare: "% overhead",
    amountIntegrated: "Estimated addition", exportInternal: "Export internal-control Excel",
    privateExportNote: "Editable Excel is for internal use and preserves quote data, including PDF images and their settings.",
    allocationZeroDiscount: "Charges cannot be included with a 100% general discount. Adjust the discount before exporting.",
    allocationReady: "Ready", allocationUnselected: "Choose at least one item for {cargo}.",
    allocationIncorrect: "{cargo} percentages must add up to 100%. Current total: {sum}%.",
    exportBlocked: "Fix allocations before export:\n{issues}",
    resicoMixedConfirm: "Estimated RESICO {amount} will be included in {count} item(s), not shown as a separate tax. Continue?",
    constructionPdfUnit: "Unit", constructionModeDescription: "Bill of quantities", constructionFileName: "Construction_Quote",
    catalogRefLabel: "Reference", noConstructionCharges: "No charges to allocate",
    pageTitle: "LinkWich-IT | Professional Quoter",
    actions: "Actions", new: "New", addItem: "Add item", generatePdf: "Generate PDF",
    pdfLanguage: "PDF language", pdfCurrent: "Same as interface", pdfSpanish: "Spanish",
    pdfEnglish: "English only", pdfBoth: "Spanish + English (2 PDFs)",
    pdfChooseFormat: "Choose an option",
    pdfBothHelp: "To download both versions, select Spanish + English and then click Generate PDF.",
    exportExcel: "Export editable Excel (internal)", exportLegacyExcel: "Export Excel (legacy format)", saveDraft: "Save draft", loadDraft: "Load draft",
    importExcel: "Import Excel", summary: "Summary", items: "Items", netSubtotal: "Net subtotal",
    itemDiscountShort: "Item discounts", vat: "VAT", total: "Total", professionalQuoter: "Professional Quoter",
    subtitle: "Create professional quotations for your clients", language: "Language", webVersion: "Web Version",
    companyData: "Company information", company: "Company", email: "Email", phone: "Phone",
    website: "Website", city: "City", currency: "Currency", fxRateLabel: "Exchange rate: 1 USD = MXN", fxLookup: "Get latest rate",
    fxCurrencyHint: "Original MXN unit prices are protected; switching to USD only changes the displayed value.",
    fxDisclaimer: "Indicative reference only, not a bank quote or Banxico FIX. Changing the USD rate recalculates item prices from their protected MXN base without accumulating rounding errors.",
    fxSourceLink: "Source: Frankfurter (central banks)",
    fxMissing: "Enter a valid exchange rate or fetch the latest available rate to convert MXN and USD.",
    fxManual: "Manual rate: 1 USD = {rate} MXN. Existing USD items update when the change is confirmed.",
    fxLatest: "Reference published {date}: 1 USD = {rate} MXN.",
    fxCached: "Last saved reference ({date}): 1 USD = {rate} MXN. You can update it.",
    fxLoading: "Fetching the latest available reference rate…",
    fxOffline: "Could not fetch rates online. The current value is retained; you may edit it manually.",
    fxInvalid: "The rate must be greater than zero and less than 1,000 MXN per USD.",
    fxPrevent: "Currency was not changed. Enter a valid rate first (1 USD = MXN).",
    fxImported: "The Excel file uses {currency}; existing items will be converted before import.",
    fxPdfText: "Reference exchange rate used: 1 USD = {rate} MXN.",
    fxExcelRate: "EXCHANGE RATE (MXN PER USD)", fxExcelDate: "EXCHANGE RATE DATE", fxExcelSource: "EXCHANGE RATE SOURCE",
    quoteData: "Quotation information",
    folio: "Quote No.", date: "Date", validityDays: "Validity (days)", serviceType: "Service type",
    serviceNetworkMonitoring: "Network monitoring", serviceVideoSurveillance: "Video surveillance",
    serviceNetworking: "Networking", serviceImplementation: "Implementation",
    serviceTechnicalSupport: "Technical support", serviceConsulting: "Consulting", serviceOther: "Other",
    clientData: "Client information", clientCompany: "Client / Company", contact: "Contact",
    clientCompanyPlaceholder: "Client or company name", contactPlaceholder: "Contact name",
    clientEmailPlaceholder: "email@client.com", phonePlaceholder: "+1 ...",
    projectSubject: "Project / Subject", projectPlaceholder: "E.g. Video surveillance implementation",
    projectLocation: "Project location", locationPlaceholder: "E.g. Los Cabos, B.C.S.",
    item: "Item", quantity: "Quantity", unitPrice: "Unit Price", discountShortPct: "Disc. %",
    amount: "Amount", action: "Action", commercialTerms: "Commercial terms", vatPct: "VAT (%)",
    generalDiscountPct: "General discount (%)", automaticResicoPct: "Automatic RESICO (%)",
    resicoRateMethod: "RESICO rate mode", resicoRateAutomatic: "Automatic (RESICO table)",
    resicoRateManual: "Manual (editable)", resicoEffectiveRate: "Applied RESICO (%)",
    resicoRateMethodHelp: "Automatic follows the calculated base; manual lets you override the percentage. This is a quoting estimate, not an official tax rate.",
    resicoRateManualInvalid: "Manual rate must be a number from 0 to 99.99 with at most two decimal places. Correct it before exporting.",
    resicoRateManualDetail: "Manual rate; automatic suggestion {rate}%",
    resicoHelp: "Calculated on the amount before VAT and included in the price. It is not shown as a separate tax in the PDF.",
    resicoTable: "RESICO table", monthly: "Monthly", annual: "Annual",
    standardResicoColumn: "Allocated RESICO ($)", standardResicoMethod: "RESICO allocation (standard)",
    standardResicoSingle: "Single item (original)", standardResicoManual: "Manual amounts ($)",
    standardResicoMethodHelp: "Check the items to include in the new column. In manual mode you may edit the total amount allocated per item.",
    standardResicoBalance: "RESICO allocation check", standardResicoBalanceHelp: "Values are totals per item, not per unit. Final prices and the PDF include allocation without showing this column.",
    standardResicoCorrect: "Fully allocated: {assigned} out of {total}, across {count} item(s).",
    standardResicoMissing: "Remaining to allocate: {amount}. Assigned {assigned} out of {total}.",
    standardResicoExcess: "Allocated amount exceeds the RESICO budget by {amount}. Assigned {assigned} out of {total}.",
    standardResicoSelect: "Select at least one eligible item to allocate RESICO.",
    standardResicoInvalid: "RESICO cannot be allocated to an item with zero quantity or a 100% item discount.",
    standardResicoZeroDiscount: "A 100% general discount prevents a RESICO charge from being integrated.",
    standardResicoNonNegative: "Enter valid non-negative amounts rounded to two decimal places.",
    standardResicoExportBlocked: "Fix the RESICO allocation before exporting:\n{issues}",
    standardResicoPdfConfirm: "RESICO {amount} will be included across {count} item(s) and will not be shown as a separate tax in the PDF. Continue?",
    applyResicoToItem: "Apply RESICO to item",
    resicoItemHelp: "When there are multiple items, select where RESICO will be included internally before printing.",
    suggestedDepositPct: "Deposit (%)",
    depositHelp: "Default is 60%. If set to 100%, it is treated as a single payment.",
    paymentMethod: "Payment method", paymentTerms: "Payment terms", notes: "Notes",
    notesPlaceholder: "Enter observations, scope, restrictions, or important notes.",
    termsConditions: "Terms and conditions", subtotalBeforeDiscounts: "Subtotal before discounts",
    itemDiscount: "Item discounts", generalDiscount: "General discount",
    estimatedTotalDiscount: "Estimated total discount", integratedResico: "Estimated RESICO included",
    appliedTo: "Applied to", clientTotal: "Client total", estimatedNetAfterResico: "Estimated net after RESICO",
    defaultPaymentTerms: "Bank transfer only.",
    defaultTerms: "This quotation is valid for the indicated period. Delivery times may vary depending on availability. Additional work not specifically listed is not included.",
    defaultProfessionalService: "Professional service", descriptionPlaceholder: "Description of the item or service",
    delete: "Delete", itemN: "Item #{n}", noItems: "No items", noDescription: "No description",
    currencyUSD: "U.S. dollars (USD)", currencyMXN: "Mexican pesos (MXN)",
    singlePayment100: "Single payment 100%", depositOf: "{percent}% deposit",
    paymentSingleDescription: "Payment in a single installment", paymentInstallmentsDescription: "Payment in installments or deferred",
    with100Single: "At 100%, this is treated as a single payment of {total}.",
    depositBalanceDetail: "{deposit}. Outstanding balance: {balance}. Remaining balance due upon delivery.",
    monthlyTable: "monthly table", annualTable: "annual table", baseBeforeVat: "Base before VAT",
    rate: "rate", integratedInto: "included in", importantResico: " Important: the amount exceeds the RESICO limit; confirm it with your accountant.",
    approxItemDiscount: "approximately {percent}% of the subtotal", approxGlobalDiscount: "approximately {percent}% overall",
    draftSaved: "Draft saved successfully.", noDraft: "There is no saved draft.", draftLoaded: "Draft loaded successfully.",
    importMissingSheets: "The file does not contain 'Resumen'/'Summary' or 'Conceptos'/'Items' sheets. Use the format exported by this quoter.",
    importSuccess: "Excel imported successfully. Existing data was preserved and the imported items were added to the current quotation.",
    excelReadError: "The Excel file could not be read.", logoLoadError: "The logo image could not be loaded: {src}",
    beforePrint: "Before printing:", resicoWillIntegrate: "The estimated RESICO of {amount} will be included internally in item #{number}:",
    resicoNotSeparate: "It will not appear as a separate tax in the PDF. Do you want to continue?",
    pdfError: "An error occurred while generating the PDF. Confirm that assets/logo-pdf.png exists.",
    clearConfirm: "Do you want to clear the current quotation?", page: "Page", of: "of",
    quoteTitle: "QUOTATION", expires: "Expires", days: "days", clientInfoTitle: "CLIENT INFORMATION",
    client: "Client", project: "Project", location: "Location", serviceTypePdf: "Service type",
    suggestedDeposit: "DEPOSIT", balanceDue: "Outstanding balance", balancePaymentTiming: "Remaining balance due upon delivery", fullQuotePayment: "Full quotation payment",
    method: "Method", financialSummary: "FINANCIAL SUMMARY", grossSubtotal: "Gross subtotal",
    itemDiscountPdf: "Item discounts", generalDiscountShort: "General discount", totalDiscountPdf: "Total discount",
    paymentTermsTitle: "PAYMENT TERMS", termsTitle: "TERMS AND CONDITIONS", notesTitle: "NOTES",
    allPricesClause: "All prices are stated in {currency} and include VAT unless otherwise indicated.",
    commercialNotesAssistant: "Commercial notes assistant",
    commercialNotesAssistantTitle: "Create conditions without writing them from scratch",
    commercialNotesAssistantHelp: "Select the supply type, lead time, and applicable conditions. You can edit the text before adding it to Notes.",
    supplyType: "Supply type", supplyService: "Service", supplyMaterial: "Materials",
    supplyEquipment: "Equipment", supplyMixed: "Materials, equipment, and services",
    estimatedDelivery: "Estimated delivery time", deliveryUnit: "Lead-time unit",
    businessDays: "Business days", calendarDays: "Calendar days", weeks: "Weeks",
    quickConditions: "Conditions to include",
    noCancellationTitle: "Non-cancelable order", noCancellationHelp: "Applies after materials or equipment have been ordered.",
    availabilityTitle: "Delivery subject to availability", availabilityHelp: "Considers manufacturer, distributor, and transportation.",
    civilWorksTitle: "Civil works not included", civilWorksHelp: "Excludes masonry, patching, painting, and physical adaptations.",
    extraWorksTitle: "Additional work quoted separately", extraWorksHelp: "Unspecified work requires authorization and a separate quotation.",
    warrantyTitle: "Manufacturer warranty", warrantyHelp: "Subject to manufacturer policies and diagnostics.",
    installationScopeTitle: "Installation limited to scope", installationScopeHelp: "Only expressly stated installation or configuration is included.",
    commercialNotesPreview: "Editable preview",
    commercialNotesPreviewPlaceholder: "The selected conditions will be generated here.",
    commercialNotesPreviewHelp: "You can revise, remove, or add text before sending it to the Notes field.",
    regenerateNotes: "Regenerate preview", appendToNotes: "Add to Notes", replaceNotes: "Replace Notes",
    commercialConditionsHeading: "COMMERCIAL CONDITIONS — {type}",
    deliveryClause: "Estimated delivery time: {days} {unit}, starting after order confirmation and receipt of the corresponding deposit.",
    executionClause: "Estimated time to schedule or perform the service: {days} {unit}, starting after authorization and receipt of the corresponding deposit.",
    noCancellationGoodsClause: "Once the order is confirmed and materials or equipment have been ordered, the order may not be canceled or returned unless expressly authorized in writing.",
    noCancellationServiceClause: "Once the service is authorized and resources or execution dates have been assigned, any cancellation or rescheduling will be subject to review and any costs already incurred.",
    availabilityClause: "Delivery times are subject to manufacturer or distributor availability, transportation, and circumstances beyond LinkWich-IT's control.",
    civilWorksClause: "Civil works, masonry, painting, patching, pathways, electrical power, and physical adaptations are not included unless expressly stated in the quoted items.",
    extraWorksClause: "Any supply, installation, configuration, or work not specified in this quotation will be quoted separately and will require prior client authorization.",
    warrantyClause: "The warranty for materials and equipment will be the warranty provided by the manufacturer and is subject to its policies, diagnostics, and conditions of use.",
    serviceWarrantyClause: "The service warranty is limited to corrections directly related to the completed scope; it does not cover third-party failures, existing infrastructure, or subsequent modifications.",
    installationScopeClause: "Installation, configuration, commissioning, and training are included only when expressly stated in the items and scope of this quotation.",
    notesAdded: "Conditions added to the Notes field.", notesReplaced: "The Notes field was replaced with the preview.",
    notesAlreadyIncluded: "These conditions are already included in Notes.", emptyCommercialPreview: "The preview is empty.",
    replaceNotesConfirm: "Do you want to replace all current content in the Notes field?",
    quoteFilePrefix: "Quotation", noFolio: "no_number", summarySheet: "Summary", itemsSheet: "Items",
    taxableNone: "No taxable base", resicoExceeds: "Exceeds $3,500,000; confirm RESICO with an accountant",
    limitMonthly25: "Up to $25,000 monthly", limitMonthly50: "Up to $50,000 monthly",
    limitMonthly83333: "Up to $83,333.33 monthly", limitMonthly208333: "Up to $208,333.33 monthly",
    limitMonthly3500000: "Up to $3,500,000 monthly", limitAnnual300: "Up to $300,000 annually",
    limitAnnual600: "Up to $600,000 annually", limitAnnual1000: "Up to $1,000,000 annually",
    limitAnnual2500: "Up to $2,500,000 annually", limitAnnual3500: "Up to $3,500,000 annually"
  }
};

const SERVICE_TYPE_KEYS = {
  "Monitoreo de red": "serviceNetworkMonitoring",
  "Videovigilancia": "serviceVideoSurveillance",
  "Networking": "serviceNetworking",
  "Implementación": "serviceImplementation",
  "Soporte técnico": "serviceTechnicalSupport",
  "Consultoría": "serviceConsulting",
  "Otro": "serviceOther"
};

let currentLanguage = localStorage.getItem("linkwich_cotizador_idioma") === "en" ? "en" : "es";

function t(key, vars = {}, lang = currentLanguage) {
  const dictionary = I18N[lang] || I18N.es;
  let value = dictionary[key] ?? I18N.es[key] ?? key;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.replaceAll(`{${name}}`, String(replacement));
  });
  return value;
}

function getCurrentLocale() {
  return currentLanguage === "en" ? "en-US" : "es-MX";
}

function getServiceTypeLabel(value) {
  return t(SERVICE_TYPE_KEYS[value] || "serviceOther");
}

function normalizeServiceType(value) {
  const normalized = String(value || "").trim().toLowerCase();
  const aliases = {
    "monitoreo de red": "Monitoreo de red", "network monitoring": "Monitoreo de red",
    "videovigilancia": "Videovigilancia", "video surveillance": "Videovigilancia",
    "networking": "Networking", "implementación": "Implementación", "implementacion": "Implementación",
    "implementation": "Implementación", "soporte técnico": "Soporte técnico", "soporte tecnico": "Soporte técnico",
    "technical support": "Soporte técnico", "consultoría": "Consultoría", "consultoria": "Consultoría",
    "consulting": "Consultoría", "otro": "Otro", "other": "Otro"
  };
  return aliases[normalized] || value || "Monitoreo de red";
}

function translateUntouchedDefault(id, key, oldLanguage, newLanguage) {
  const el = document.getElementById(id);
  if (!el) return;
  const oldDefault = t(key, {}, oldLanguage);
  if (String(el.value || "").trim() === oldDefault) {
    el.value = t(key, {}, newLanguage);
  }
}

function refreshDynamicTranslations() {
  document.querySelectorAll(".lwq-catalog-fields summary").forEach(el => el.textContent = t("catalogDetails"));
  document.querySelectorAll(".lwq-catalog-fields [data-lwq-label]").forEach(el => el.textContent = t(el.dataset.lwqLabel));
  renderPdfImages();
  document.querySelectorAll("#conceptosBody .unidad").forEach(select => {
    select.setAttribute("aria-label", t("unit"));
    for (const option of select.options) {
      if (Object.hasOwn(QUOTE_UNITS, option.value)) option.textContent = t(QUOTE_UNITS[option.value]);
    }
  });
  document.querySelectorAll("#conceptosBody .concepto").forEach(input => {
    input.placeholder = t("descriptionPlaceholder");
  });
  document.querySelectorAll("#conceptosBody .btn-delete").forEach(button => {
    button.textContent = t("delete");
  });
}

function applyLanguage(language, options = {}) {
  const nextLanguage = language === "en" ? "en" : "es";
  const previousLanguage = currentLanguage;
  const translateDefaults = options.translateDefaults !== false;
  const persist = options.persist !== false;
  const recalculate = options.recalculate !== false;

  if (translateDefaults) {
    const sourceLanguages = [...new Set([previousLanguage, nextLanguage === "en" ? "es" : "en"])];

    [
      ["formaPago", "defaultPaymentTerms"],
      ["terminos", "defaultTerms"]
    ].forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const currentValue = String(el.value || "").trim();
      if (sourceLanguages.some(lang => currentValue === t(key, {}, lang))) {
        el.value = t(key, {}, nextLanguage);
      }
    });

    document.querySelectorAll("#conceptosBody .concepto").forEach(input => {
      const currentValue = String(input.value || "").trim();
      if (sourceLanguages.some(lang => currentValue === t("defaultProfessionalService", {}, lang))) {
        input.value = t("defaultProfessionalService", {}, nextLanguage);
      }
    });
  }

  currentLanguage = nextLanguage;
  document.documentElement.lang = nextLanguage;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  const languageSelect = document.getElementById("idioma");
  if (languageSelect) languageSelect.value = nextLanguage;

  refreshDynamicTranslations();
  if (typeof renderFXStatus === "function") renderFXStatus();
  if (typeof actualizarVistaNotasComerciales === "function") {
    actualizarVistaNotasComerciales();
  }
  if (persist) localStorage.setItem("linkwich_cotizador_idioma", nextLanguage);
  if (recalculate && typeof recalcularTodo === "function") recalcularTodo();
}


/* ==========================================================
   MONEDA REAL MXN / USD - cotización en la moneda visible.
   1 USD = tipoCambioMXN pesos. Al cambiar la moneda se convierten
   precios base, indirectos y montos RESICO manuales, NO las tasas.
   La fuente de referencia no es el FIX fiscal de Banxico.
   ========================================================== */
const LWQ_FX_STORAGE_KEY = "linkwich_cotizador_fx_v1";
const LWQ_FX_URL = "https://api.frankfurter.dev/v2/rate/USD/MXN";
let quoteCurrency = document.getElementById("moneda")?.value === "USD" ? "USD" : "MXN";
let fxDetails = { source: "", date: "", status: "missing", edited: false };
let fxFetchSequence = 0;
// Tasa con la que se encuentran valorizados los precios que aparecen en USD.
// Se separa del input editable para no recalcular precios varias veces mientras
// el usuario teclea un número incompleto (p.ej. 18.20).
let fxAppliedRateUSD = null;

function getFXRate() {
  const raw = String(document.getElementById("tipoCambioMXN")?.value ?? "").trim();
  if (raw === "") return null;
  const rate = Number(raw);
  return Number.isFinite(rate) && rate > 0 && rate < 1000 ? rate : null;
}
function formatFXRate(rate) {
  return Number(rate).toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
}
function fxConvertNumber(value, from, to, rate = getFXRate()) {
  if (from === to) return Number(value) || 0;
  if (!rate || !["MXN", "USD"].includes(from) || !["MXN", "USD"].includes(to)) throw new Error("Invalid FX conversion");
  return (Number(value) || 0) * (from === "MXN" ? 1 / rate : rate);
}
function fxRound(value, digits = 8) {
  return Number((Number(value) || 0).toFixed(digits));
}
function renderFXStatus() {
  const el = document.getElementById("tipoCambioEstado");
  if (!el) return;
  const rate = getFXRate();
  el.classList.toggle("lwq-fx-good", !!rate && fxDetails.status !== "error");
  el.classList.toggle("lwq-fx-error", !rate || fxDetails.status === "error");
  if (fxDetails.status === "loading") el.textContent = t("fxLoading");
  else if (fxDetails.status === "error") el.textContent = t("fxOffline");
  else if (!rate) el.textContent = t("fxMissing");
  else if (fxDetails.status === "manual") el.textContent = t("fxManual", {rate: formatFXRate(rate)});
  else if (fxDetails.status === "cache") el.textContent = t("fxCached", {rate: formatFXRate(rate), date: fxDetails.date || "—"});
  else el.textContent = t("fxLatest", {rate: formatFXRate(rate), date: fxDetails.date || "—"});
}
/* ============================================================
   V5 - PRECIOS BASE MXN INMUTABLES ANTE CAMBIOS DE DIVISA.
   El precio mostrado es una vista derivada de precioBaseMxn.
   Solo una edición directa del precio cambia el valor base.
   ============================================================ */
function fxRateValida(rate) {
  return Number.isFinite(Number(rate)) && Number(rate) > 0 && Number(rate) < 1000;
}
function fxBaseDesdeVisible(valor, moneda = quoteCurrency, tasa = null) {
  const numero = Number(valor) || 0;
  if (moneda !== "USD") return numero;
  const rate = tasa ?? fxAppliedRateUSD ?? getFXRate();
  if (!fxRateValida(rate)) throw new Error("Es necesario un tipo de cambio para crear el precio base MXN.");
  return numero * Number(rate);
}
function fxPrecioBase(row) {
  const guardado = row.dataset.precioBaseMxn;
  if (guardado !== undefined && guardado !== "" && Number.isFinite(Number(guardado))) return Number(guardado);
  const precio = Number(row.querySelector(".precio")?.value || 0);
  const base = fxBaseDesdeVisible(precio);
  row.dataset.precioBaseMxn = String(base);
  return base;
}
function fxRegistrarPrecioEditado(row) {
  const input = row.querySelector(".precio");
  if (!input) return;
  if (quoteCurrency === "USD" && !fxRateValida(fxAppliedRateUSD ?? getFXRate())) return;
  row.dataset.precioBaseMxn = String(fxBaseDesdeVisible(input.value));
}
function fxActualizarBolsaBaseDesdeInput() {
  const campo = document.getElementById("indirectoBase");
  if (!campo) return;
  if (quoteCurrency === "USD" && !fxRateValida(fxAppliedRateUSD ?? getFXRate())) return;
  campo.dataset.fxBaseMxn = String(fxBaseDesdeVisible(campo.value));
}
function fxMontoBaseAsignado(entry) {
  if (entry.amountBaseMxn !== undefined && entry.amountBaseMxn !== null &&
      Number.isFinite(Number(entry.amountBaseMxn))) return Number(entry.amountBaseMxn);
  entry.amountBaseMxn = fxBaseDesdeVisible(entry.amount);
  return entry.amountBaseMxn;
}
function fxGuardarMontoManual(entry) {
  entry.amountBaseMxn = fxBaseDesdeVisible(entry.amount);
}
function fxDistribuirMontosDesdeBase(rebalanceManual) {
  const rows = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];
  if (stdResicoMode() !== "manual") return;
  const rate = quoteCurrency === "USD" ? getFXRate() : 1;
  const original = rows.map(row => {
    const entry = ensureStandardResico(row.dataset.rowId);
    const base = fxMontoBaseAsignado(entry);
    entry.amount = Math.round((quoteCurrency === "USD" ? base / rate : base) * 100) / 100;
    return {rowId:row.dataset.rowId, selected:entry.selected, base};
  });
  if (!rebalanceManual) return; // Nunca ocultar un reparto manual previamente incompleto.
  const financial = calcularDatosFinancieros({actualizarUI:false});
  const eligible = original.filter(e => e.selected && e.base > 0 &&
    financial.conceptosBase.some(x => x.rowId === e.rowId && x.cantidad > 0 && x.descuento < 100));
  if (!eligible.length) return;
  const mapped = eligible.map(e => ({ index: financial.conceptosBase.findIndex(x => x.rowId === e.rowId) }));
  const parts = exactCentsByWeights(financial.standardResico.budgetCents, mapped, eligible.map(e => e.base));
  original.filter(e => e.selected).forEach(e => {ensureStandardResico(e.rowId).amount = 0;});
  parts.forEach(p => {ensureStandardResico(financial.conceptosBase[p.index].rowId).amount = p.amount;});
  // Importante: amountBaseMxn queda intacto para que el viaje redondo recupere
  // los montos originales de MXN y no acumule redondeos.
}
function fxPintarImportesDesdeBase(rate, rebalanceManual = false) {
  if (quoteCurrency === "USD" && !fxRateValida(rate)) return false;
  [...conceptosBody.querySelectorAll("tr.lwq-item-row")].forEach(row => {
    const input = row.querySelector(".precio");
    if (!input) return;
    const base = fxPrecioBase(row);
    input.value = quoteCurrency === "USD" ? String(fxRound(base / rate, 8)) : String(base);
  });
  const indirecto = document.getElementById("indirectoBase");
  if (indirecto) {
    const base = indirecto.dataset.fxBaseMxn === undefined
      ? fxBaseDesdeVisible(indirecto.value, quoteCurrency, fxAppliedRateUSD ?? rate)
      : Number(indirecto.dataset.fxBaseMxn);
    indirecto.dataset.fxBaseMxn = String(base);
    indirecto.value = quoteCurrency === "USD" ? String(fxRound(base / rate, 8)) : String(base);
  }
  fxDistribuirMontosDesdeBase(rebalanceManual);
  return true;
}
function actualizarCotizacionUSDPorTipoCambio(tasaNueva) {
  const rate = Number(tasaNueva);
  if (!fxRateValida(rate)) return false;
  if (quoteCurrency !== "USD") { fxAppliedRateUSD = null; return true; }
  if (fxAppliedRateUSD === rate) return true;
  const input = document.getElementById("tipoCambioMXN");
  const newValue = input?.value;
  // La validez del reparto previo se evalúa con la tasa con la que
  // se mostraban los importes (no con la tasa nueva que se está capturando).
  if (input && fxRateValida(fxAppliedRateUSD)) input.value = formatFXRate(fxAppliedRateUSD);
  let repartidoCorrectamente = false;
  try { repartidoCorrectamente = asignacionesManualAntesValidas(); }
  finally { if (input) input.value = newValue; }
  fxAppliedRateUSD = rate;
  fxPintarImportesDesdeBase(rate, repartidoCorrectamente);
  return true;
}
function setFXReference(rate, details = {}, options = {}) {
  if (!fxRateValida(rate)) return false;
  const input = document.getElementById("tipoCambioMXN");
  input.value = formatFXRate(rate);
  if (options.reprice !== false) actualizarCotizacionUSDPorTipoCambio(Number(rate));
  else fxAppliedRateUSD = quoteCurrency === "USD" ? Number(rate) : null;
  fxDetails = { ...fxDetails, ...details };
  renderFXStatus();
  return true;
}
async function consultarTipoCambioFX(automatico = false) {
  const sequence = ++fxFetchSequence;
  if (!automatico) {
    fxDetails.status = "loading";
    renderFXStatus();
  }
  try {
    const response = await fetch(LWQ_FX_URL, {cache:"no-store"});
    if (!response.ok) throw new Error(`FX HTTP ${response.status}`);
    const data = await response.json();
    const rate = Number(data.rate);
    if (String(data.base).toUpperCase() !== "USD" || String(data.quote).toUpperCase() !== "MXN" ||
        !Number.isFinite(rate) || rate <= 0 || rate >= 1000 || !/^\d{4}-\d{2}-\d{2}$/.test(String(data.date))) {
      throw new Error("Invalid FX API payload");
    }
    // Si el usuario cambió manualmente la tasa mientras llegaba la respuesta,
    // no pisar su decisión comercial.
    if (sequence !== fxFetchSequence || (automatico && fxDetails.edited)) return;
    setFXReference(rate, {status:"online", source:"Frankfurter", date:String(data.date), edited:false});
    localStorage.setItem(LWQ_FX_STORAGE_KEY, JSON.stringify({rate, date:String(data.date), source:"Frankfurter"}));
    recalcularTodo();
  } catch (error) {
    if (sequence !== fxFetchSequence) return;
    if (!automatico || !getFXRate()) fxDetails.status = "error";
    renderFXStatus();
    console.warn("Tipo de cambio no disponible; se permite edición manual.", error);
  }
}
function asignacionesManualAntesValidas() {
  if (isConstructionMode() || stdResicoMode() !== "manual") return false;
  const financial = calcularDatosFinancieros({actualizarUI:false});
  return !financial.standardResico.issues.length;
}
function convertirCotizacionA(monedaDestino, options = {}) {
  const monedaOrigen = quoteCurrency;
  if (!["MXN", "USD"].includes(monedaDestino)) return false;
  const selector = document.getElementById("moneda");
  if (monedaDestino === monedaOrigen) {
    selector.value = monedaOrigen;
    recalcularTodo();
    return true;
  }
  const rate = getFXRate();
  if (!rate) {
    selector.value = monedaOrigen;
    renderFXStatus();
    if (!options.silent) alert(t("fxPrevent"));
    return false;
  }
  ++fxFetchSequence;
  fxDetails.edited = true;
  // Verificar el reparto manual ANTES de cambiar moneda. Las proporciones
  // se calculan después desde las referencias MXN, sin perder centavos.
  const rebalanceManual = asignacionesManualAntesValidas();
  // Nunca convertir dos veces el número ya redondeado que ve el usuario.
  quoteCurrency = monedaDestino;
  selector.value = monedaDestino;
  fxPintarImportesDesdeBase(rate, rebalanceManual);
  fxAppliedRateUSD = monedaDestino === "USD" ? rate : null;
  recalcularTodo();
  return true;
}
function fijarMonedaDeDatos(moneda) {
  quoteCurrency = moneda === "USD" ? "USD" : "MXN";
  document.getElementById("moneda").value = quoteCurrency;
  fxAppliedRateUSD = quoteCurrency === "USD" ? getFXRate() : null;
}
function validarTipoCambioExportacion() {
  if (quoteCurrency !== "USD" || getFXRate()) return true;
  alert(t("fxMissing"));
  document.getElementById("tipoCambioMXN")?.scrollIntoView({behavior:"smooth",block:"center"});
  return false;
}
function inicializarFX() {
  try {
    const saved = JSON.parse(localStorage.getItem(LWQ_FX_STORAGE_KEY) || "null");
    if (saved && saved.source === "Frankfurter" && saved.rate) {
      setFXReference(saved.rate, {status:"cache", source:"Frankfurter",date:saved.date,edited:false});
    }
  } catch (error) { console.warn("La referencia guardada de divisas no se pudo leer.", error); }
  document.getElementById("moneda")?.addEventListener("change", e => convertirCotizacionA(e.target.value));
  const tipoCambioInput = document.getElementById("tipoCambioMXN");
  tipoCambioInput?.addEventListener("input", () => {
    ++fxFetchSequence;
    fxDetails = {status:"manual", source:"Manual", date:"", edited:true};
    renderFXStatus();
    // Mientras se está tecleando, conservar intactos los precios USD.
    // Se actualizan al confirmar (Enter o abandonar el campo).
    if (quoteCurrency !== "USD") recalcularTodo();
  });
  tipoCambioInput?.addEventListener("change", () => {
    const tasaNueva = getFXRate();
    if (!tasaNueva && quoteCurrency === "USD" && fxAppliedRateUSD) {
      tipoCambioInput.value = formatFXRate(fxAppliedRateUSD);
      renderFXStatus();
      alert(t("fxInvalid"));
      return;
    }
    if (tasaNueva) actualizarCotizacionUSDPorTipoCambio(tasaNueva);
    recalcularTodo();
  });
  document.getElementById("btnConsultarTipoCambio")?.addEventListener("click", () => consultarTipoCambioFX(false));
  renderFXStatus();
  consultarTipoCambioFX(true);
}

/* ==========================================================
   PORCENTAJE RESICO: automatico por tabla o manual.
   El override solo afecta la cotizacion ESTANDAR.
   Constructoras siempre conserva la tasa automatica original.
   ========================================================== */
let resicoTasaManualCapturada = null;
function getResicoModoTasa() {
  return document.getElementById("resicoModoTasa")?.value === "manual" ? "manual" : "automatico";
}
function getResicoRateInfoAplicada(base, constructoras = false, tasaConstructora = null) {
  const auto = constructoras ? tasaConstructora : getResicoRateInfo(base);
  if (constructoras || getResicoModoTasa() !== "manual") {
    return {...auto, tasaAutomatica: auto.tasa, manual: false, errorManual: ""};
  }
  if (resicoTasaManualCapturada === null) {
    resicoTasaManualCapturada = String(auto.tasa);
  }
  const raw = String(resicoTasaManualCapturada).trim();
  const valido = /^\d+(?:\.\d{1,2})?$/.test(raw) && Number(raw) >= 0 && Number(raw) <= 99.99;
  if (!valido) {
    // No inventar ni aplicar una tasa invalida: mantener calculo automatico
    // provisional y BLOQUEAR exportacion hasta que el usuario corrija.
    return {...auto, tasaAutomatica: auto.tasa, manual: true, errorManual: t("resicoRateManualInvalid")};
  }
  const tasa = Number(raw);
  return {
    ...auto, tasa, tasaDecimal: tasa / 100,
    tasaAutomatica: auto.tasa, manual: true, errorManual: ""
  };
}

/* ==========================================================
   RESICO POR CONCEPTO - SOLO MODO ESTANDAR.
   Asignaciones guardadas por ID estable de fila; montos son en pesos
   despues de descuentos, y se integran al precio unitario de salida.
   ========================================================== */
const standardResicoAllocation = Object.create(null);
let lastStandardResicoAuto = null;
let standardManualInitialized = false;
const STD_RESICO_MODES = ["unico", "iguales", "proporcional", "manual"];
function stdResicoMode() {
  const value = document.getElementById("resicoDistribucionEstandar")?.value;
  return STD_RESICO_MODES.includes(value) ? value : "unico";
}
function ensureStandardResico(rowId) {
  const id = String(rowId || "");
  if (!standardResicoAllocation[id]) standardResicoAllocation[id] = { selected: true, amount: 0, amountBaseMxn: 0 };
  return standardResicoAllocation[id];
}
function amountCents(value) { return Math.round(Number(value || 0) * 100); }
function exactCentsByWeights(targetCents, entries, weights) {
  if (!entries.length || !targetCents) return [];
  const sum = weights.reduce((a,b) => a+b, 0);
  if (sum <= 0) weights = entries.map(() => 1);
  const wsum = weights.reduce((a,b) => a+b, 0);
  const portions = entries.map((entry, i) => {
    const exact = targetCents * weights[i] / wsum;
    return { index: entry.index, cents: Math.floor(exact), fraction: exact - Math.floor(exact) };
  });
  let residual = targetCents - portions.reduce((a,b) => a+b.cents, 0);
  const order = portions.map((p,i) => i).sort((a,b) => portions[b].fraction - portions[a].fraction || a-b);
  for (let i=0; i < residual; i++) portions[order[i % order.length]].cents++;
  return portions.filter(p => p.cents > 0).map(p => ({index:p.index, amount:p.cents/100}));
}
function prepareStandardResicoAllocation(conceptos, budget, globalFactor, singleIndex) {
  const mode = stdResicoMode();
  const centsBudget = Math.max(0, amountCents(budget));
  const issues = [];
  const eligible = item => Number(item.cantidad) > 0 && Number(item.descuento) < 100;
  const selected = [];
  if (mode === "unico") {
    if (conceptos[singleIndex]) selected.push({item: conceptos[singleIndex], index:singleIndex});
  } else {
    conceptos.forEach((item,index) => {
      if (ensureStandardResico(item.rowId).selected) selected.push({item,index});
    });
  }
  let allocations = [];
  if (centsBudget && globalFactor <= 0) issues.push(t("standardResicoZeroDiscount"));
  if (centsBudget && selected.some(entry => !eligible(entry.item))) issues.push(t("standardResicoInvalid"));
  const valid = selected.filter(entry => eligible(entry.item));
  if (centsBudget && !valid.length) issues.push(t("standardResicoSelect"));
  if (mode === "manual") {
    let invalidInput = false;
    allocations = valid.map(entry => {
      const raw = Number(ensureStandardResico(entry.item.rowId).amount);
      if (!Number.isFinite(raw) || raw < 0 || Math.abs(raw * 100 - Math.round(raw * 100)) > 0.000001) invalidInput = true;
      return { index:entry.index, amount: Math.max(0, amountCents(raw))/100 };
    }).filter(entry => entry.amount > 0);
    if (invalidInput) issues.push(t("standardResicoNonNegative"));
  } else if (mode === "unico") {
    if (valid.length && centsBudget) allocations = [{index:valid[0].index, amount:centsBudget/100}];
  } else {
    const weights = valid.map(entry => mode === "iguales" ? 1 : Math.max(0, entry.item.importe));
    allocations = exactCentsByWeights(centsBudget, valid, weights);
  }
  const allocatedCents = allocations.reduce((acc,entry) => acc + amountCents(entry.amount), 0);
  if (allocatedCents < centsBudget) {
    issues.push(t("standardResicoMissing", {amount:formatMoney((centsBudget-allocatedCents)/100), assigned:formatMoney(allocatedCents/100), total:formatMoney(centsBudget/100)}));
  } else if (allocatedCents > centsBudget) {
    issues.push(t("standardResicoExcess", {amount:formatMoney((allocatedCents-centsBudget)/100), assigned:formatMoney(allocatedCents/100), total:formatMoney(centsBudget/100)}));
  }
  const perRow = Object.create(null);
  allocations.forEach(entry => { const id = conceptos[entry.index].rowId; perRow[id] = (perRow[id] || 0) + entry.amount; });
  return { mode, allocations, perRow, issues, selectedCount:allocations.length, allocatedCents, budgetCents:centsBudget };
}
function updateStandardResicoUI(financial) {
  if (isConstructionMode()) return;
  const res = financial.standardResico;
  if (res.mode !== "manual") lastStandardResicoAuto = res;
  const multiple = res.mode !== "unico";
  document.body.classList.toggle("lwq-standard-resico-multiple", multiple);
  const rows = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];
  rows.forEach((row,index) => {
    const item = financial.conceptosBase[index];
    const entry = ensureStandardResico(row.dataset.rowId);
    const box = row.querySelector(".lwq-standard-resico-select");
    const input = row.querySelector(".lwq-standard-resico-importe");
    if (!box || !input) return;
    const eligible = item.cantidad > 0 && item.descuento < 100;
    box.checked = multiple ? !!entry.selected : index === financial.resicoConceptoIndex;
    box.disabled = !multiple || (!eligible && !box.checked);
    input.readOnly = res.mode !== "manual" || !entry.selected || !eligible;
    input.disabled = !eligible && !entry.selected;
    input.max = (res.budgetCents / 100).toFixed(2);
    const value = res.mode === "manual" ? (entry.selected ? entry.amount : 0) : (res.perRow[item.rowId] || 0);
    if (document.activeElement !== input) input.value = Number(value || 0).toFixed(2);
    input.classList.toggle("lwq-standard-resico-error", res.mode === "manual" && !!entry.selected && (Number(value) < 0 || Number(value) > (res.budgetCents/100) + 0.0001));
  });
  const status = document.getElementById("resicoEstandarEstado");
  if (status) {
    status.textContent = res.issues.length ? res.issues.join(" | ") : t("standardResicoCorrect", {
      assigned:formatMoney(res.allocatedCents / 100), total:formatMoney(res.budgetCents / 100), count:res.selectedCount
    });
    status.classList.toggle("lwq-standard-status--error", !!res.issues.length);
  }
}
function initStandardResico() {
  const select = document.getElementById("resicoDistribucionEstandar");
  if (!select) return;
  select.addEventListener("change", () => {
    if (stdResicoMode() === "manual" && !standardManualInitialized) {
      // Mantener los mismos importes que estaba mostrando la distribución automática.
      if (lastStandardResicoAuto) {
        Object.entries(lastStandardResicoAuto.perRow).forEach(([rowId, amount]) => {
          const entry = ensureStandardResico(rowId);
          entry.amount = amount;
          fxGuardarMontoManual(entry);
        });
      }
      standardManualInitialized = true;
    }
    recalcularTodo();
  });
  recalcularTodo();
}
function validateStandardResicoExport() {
  if (isConstructionMode()) return true;
  if (!validarPreciosMayorista()) return false;
  const data = calcularDatosFinancieros({actualizarUI:false});
  const issues = data.standardResico?.issues || [];
  if (!issues.length) return true;
  alert(t("standardResicoExportBlocked", {issues:issues.join("\n• ")}));
  document.getElementById("resicoEstandarEstado")?.scrollIntoView({behavior:"smooth",block:"center"});
  return false;
}

/* ==========================================================
   COTIZADOR PARA CONSTRUCTORAS - MODULO AISLADO
   Todas las cantidades de reparto son internas y SOLO se suman
   a los precios de venta en memoria, nunca al costo base de fila.
   ========================================================== */
const CONSTRUCTION_DRAFT_KEY = "linkwich_cotizador_borrador_constructora_v1";
let nextBuilderRowId = 1;
const builderAllocation = Object.create(null);
let builderLastBreakdown = {};
let builderLastIssues = [];

function isConstructionMode() {
  return document.getElementById("modoCotizador")?.value === "constructora";
}
function getBuilderDraftKey() {
  return isConstructionMode() ? CONSTRUCTION_DRAFT_KEY : "linkwich_cotizador_borrador";
}
function getBuilderNumber(id) {
  const value = Number(document.getElementById(id)?.value || 0);
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}
function ensureBuilderAllocation(rowId) {
  const id = String(rowId || "");
  if (!builderAllocation[id]) builderAllocation[id] = { resico: false, indirectos: false, resicoPct: 0, indirectosPct: 0 };
  return builderAllocation[id];
}
function builderSelectionKey(type) { return type === "resico" ? "resico" : "indirectos"; }
function getBuilderModeFor(type) {
  return document.getElementById(type === "resico" ? "metodoResicoDistribucion" : "metodoIndirectosDistribucion")?.value || "proporcional";
}
function buildBuilderWeights(conceptos, type, value, issues) {
  if (value <= 0.0000001) return [];
  const key = builderSelectionKey(type);
  const selected = conceptos.map((item, index) => ({ item, index, selection: ensureBuilderAllocation(item.rowId) }))
    .filter(entry => entry.selection[key] && entry.item.cantidad > 0 && Number(entry.item.descuento) < 100);
  if (!selected.length) {
    issues.push(t("allocationUnselected", { cargo: type === "resico" ? "RESICO" : t("applyIndirect") }));
    return [];
  }
  const method = getBuilderModeFor(type);
  let weights;
  if (method === "iguales") weights = selected.map(() => 1);
  else if (method === "manual") {
    weights = selected.map(entry => Math.max(0, Number(entry.selection[`${key}Pct`]) || 0));
    const rawSum = weights.reduce((sum, n) => sum + n, 0);
    if (Math.abs(rawSum - 100) > 0.011) {
      issues.push(t("allocationIncorrect", { cargo: key === "resico" ? "RESICO" : t("applyIndirect"), sum: formatPercent(rawSum) }));
    }
    if (rawSum < 0.0000001) weights = selected.map(() => 1);
  } else {
    weights = selected.map(entry => Math.max(0, Number(entry.item.importe) || 0));
    if (weights.every(weight => weight <= 0)) weights = selected.map(() => 1);
  }
  const weightSum = weights.reduce((sum,n) => sum + n, 0);
  const result = selected.map((entry, i) => ({ index: entry.index, weight: weights[i] / weightSum }));
  // En centavos: conserva el importe íntegro sin diferencias acumuladas por redondeo.
  let centsRemaining = Math.round(value * 100);
  return result.map((entry, index) => {
    const cents = index === result.length - 1 ? centsRemaining : Math.round(value * 100 * entry.weight);
    centsRemaining -= cents;
    return { index: entry.index, amount: cents / 100, weight: entry.weight };
  });
}
function applyBuilderAllocations(conceptos, allocations) {
  let adjusted = conceptos.map(item => ({ ...item }));
  allocations.forEach(entry => {
    adjusted = aplicarCargoResicoAConceptos(adjusted, entry.amount, entry.index);
  });
  return adjusted;
}
function prepareBuilderCalculation(conceptosBase, generalDiscountFactor, originalAfterDiscount) {
  const rawBase = getBuilderNumber("indirectoBase");
  const markup = getBuilderNumber("indirectoPorcentaje");
  const totalIndirectos = Math.round(rawBase * (1 + markup / 100) * 100) / 100;
  const issues = [];
  if (generalDiscountFactor <= 0 && totalIndirectos > 0) issues.push(t("allocationZeroDiscount"));
  const preGeneralCharge = generalDiscountFactor > 0 ? totalIndirectos / generalDiscountFactor : totalIndirectos;
  const indirectAlloc = buildBuilderWeights(conceptosBase, "indirectos", preGeneralCharge, issues);
  const withIndirects = applyBuilderAllocations(conceptosBase, indirectAlloc);
  const baseWithIndirects = originalAfterDiscount + totalIndirectos;
  const rateInfo = getResicoRateInfo(baseWithIndirects);
  const resicoAmount = baseWithIndirects > 0 && rateInfo.tasaDecimal > 0 && rateInfo.tasaDecimal < 1
    ? baseWithIndirects * (rateInfo.tasaDecimal / (1 - rateInfo.tasaDecimal)) : 0;
  const resicoBeforeGlobal = generalDiscountFactor > 0 ? resicoAmount / generalDiscountFactor : resicoAmount;
  const resicoAlloc = buildBuilderWeights(conceptosBase, "resico", resicoBeforeGlobal, issues);
  const finalItems = applyBuilderAllocations(withIndirects, resicoAlloc);
  const detailed = {};
  conceptosBase.forEach(item => detailed[item.rowId] = { resico: 0, indirectos: 0 });
  indirectAlloc.forEach(e => { detailed[conceptosBase[e.index].rowId].indirectos += e.amount; });
  resicoAlloc.forEach(e => { detailed[conceptosBase[e.index].rowId].resico += e.amount; });
  return { rateInfo, resicoAmount, totalIndirectos, resicoBeforeGlobal, indirectAlloc, resicoAlloc, finalItems, detailed, issues };
}
function updateBuilderModeUI() {
  const on = isConstructionMode();
  document.body.classList.toggle("lwq-mode-construction", on);
  if (on) document.body.classList.remove("lwq-standard-resico-multiple");
  const card = document.getElementById("constructorCard");
  if (card) card.hidden = !on;
  document.getElementById("resicoConceptoIndex")?.closest(".field")?.classList.toggle("lwq-construction-hide", on);
  document.getElementById("btnExcelInterno")?.classList.toggle("lwq-hidden", !on);
  document.querySelectorAll("#conceptosBody tr.lwq-item-row").forEach(row => {
    const input = row.querySelector(".concepto");
    const longInput = row.querySelector("textarea.concepto-larga");
    if (input && longInput) longInput.value = input.value;
  });
  renderBuilderAllocationTable();
  recalcularTodo();
}
function renderBuilderAllocationTable() {
  const target = document.getElementById("tablaDistribucionBody");
  if (!target || !isConstructionMode()) return;
  const rows = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];
  const previousActiveId = document.activeElement?.dataset?.builderFocus || "";
  const previousStart = document.activeElement?.selectionStart;
  target.textContent = "";
  rows.forEach((row, i) => {
    const rowId = row.dataset.rowId;
    const selection = ensureBuilderAllocation(rowId);
    const tr = document.createElement("tr");
    const name = row.querySelector(".concepto")?.value || t("noDescription");
    const partida = row.querySelector(".partida")?.value || String(i+1);
    function td(text, cssName) {
      const cell = document.createElement("td");
      if (cssName) cell.className = cssName;
      cell.textContent = String(text);
      tr.appendChild(cell);
      return cell;
    }
    td(partida, "lwq-assign-code");
    td(name.substring(0,115), "lwq-assign-description");
    [["resico", "resicoPct"],["indirectos", "indirectosPct"]].forEach(([key,pct]) => {
      const checkTd = document.createElement("td");
      const check = document.createElement("input");
      check.type = "checkbox"; check.checked = !!selection[key]; check.dataset.builderFocus = `${rowId}-${key}`;
      check.addEventListener("change", () => {
        selection[key] = check.checked;
        renderBuilderAllocationTable();
        recalcularTodo();
      });
      checkTd.appendChild(check); tr.appendChild(checkTd);
      const valueTd = document.createElement("td");
      const input = document.createElement("input");
      input.type = "number"; input.className = "lwq-pct-input";
      input.min = "0"; input.max = "100"; input.step = "0.01";
      input.dataset.builderFocus = `${rowId}-${pct}`;
      input.value = Number(selection[pct] || 0).toString();
      input.disabled = !selection[key] || getBuilderModeFor(key) !== "manual";
      input.addEventListener("input", () => {
        selection[pct] = Math.max(0, Math.min(100, Number(input.value) || 0));
        recalcularTodo();
      });
      valueTd.appendChild(input); tr.appendChild(valueTd);
    });
    const increment = td("$0.00", "lwq-assign-amount");
    increment.dataset.rowId = rowId;
    target.appendChild(tr);
  });
  if (previousActiveId) {
    const focusEl = [...target.querySelectorAll("[data-builder-focus]")].find(el => el.dataset.builderFocus === previousActiveId);
    if (focusEl && !focusEl.disabled) {
      focusEl.focus();
      if (focusEl.setSelectionRange && Number.isInteger(previousStart)) {
        try { focusEl.setSelectionRange(previousStart, previousStart); } catch (_) {}
      }
    }
  }
}
function updateBuilderFinancialUI(financieros) {
  if (!isConstructionMode()) return;
  const el = id => document.getElementById(id);
  if (el("bolsaTotalVista")) el("bolsaTotalVista").textContent = formatMoney(financieros.builderTotalIndirectos);
  if (el("resicoDistribuirVista")) el("resicoDistribuirVista").textContent = formatMoney(financieros.isrResicoMonto);
  const issues = financieros.builderIssues || [];
  if (el("allocationEstado")) el("allocationEstado").textContent = issues.length ? `${issues.length} pendiente(s)` : t("allocationReady");
  if (el("distribucionAviso")) {
    el("distribucionAviso").textContent = issues.length ? issues.join(" | ") : t("allocationReady");
    el("distribucionAviso").classList.toggle("lwq-allocation-warning--bad", !!issues.length);
  }
  document.querySelectorAll(".lwq-assign-amount").forEach(cell => {
    const data = financieros.builderBreakdown?.[cell.dataset.rowId] || { resico: 0, indirectos: 0 };
    cell.textContent = formatMoney((data.resico || 0) + (data.indirectos || 0));
  });
}
function validateBuilderExport() {
  if (!isConstructionMode()) return validateStandardResicoExport();
  const d = calcularDatosFinancieros({ actualizarUI: false });
  if (d.builderIssues?.length) {
    alert(t("exportBlocked", { issues: d.builderIssues.join("\\n• ") }));
    document.getElementById("constructorCard")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  return true;
}
function getBuilderFormInfo() {
  return {
    modoCotizador: isConstructionMode() ? "constructora" : "normal",
    catalogoReferencia: document.getElementById("catalogoReferencia")?.value || "",
    indirectoBase: getBuilderNumber("indirectoBase"),
    indirectoBaseMXN: Number(document.getElementById("indirectoBase")?.dataset.fxBaseMxn ?? 0),
    indirectoPorcentaje: getBuilderNumber("indirectoPorcentaje"),
    metodoResicoDistribucion: getBuilderModeFor("resico"),
    metodoIndirectosDistribucion: getBuilderModeFor("indirectos"),
    builderAllocation: JSON.parse(JSON.stringify(builderAllocation))
  };
}
function restoreBuilderForm(data = {}) {
  document.getElementById("modoCotizador").value = data.modoCotizador === "constructora" ? "constructora" : "normal";
  document.getElementById("catalogoReferencia").value = data.catalogoReferencia || "";
  document.getElementById("indirectoBase").value = data.indirectoBase ?? 0;
  // Al restaurar una cotización antigua, el valor base se establece
  // después de recuperar la moneda y el tipo de cambio del documento.
  delete document.getElementById("indirectoBase").dataset.fxBaseMxn;
  document.getElementById("indirectoPorcentaje").value = data.indirectoPorcentaje ?? 0;
  document.getElementById("metodoResicoDistribucion").value = data.metodoResicoDistribucion || "proporcional";
  document.getElementById("metodoIndirectosDistribucion").value = data.metodoIndirectosDistribucion || "proporcional";
  Object.keys(builderAllocation).forEach(k => delete builderAllocation[k]);
  Object.entries(data.builderAllocation || {}).forEach(([k,v]) => {
    builderAllocation[k] = { resico: !!v.resico, indirectos: !!v.indirectos, resicoPct: Number(v.resicoPct)||0, indirectosPct: Number(v.indirectosPct)||0 };
  });
  updateBuilderModeUI();
}
function initBuilderMode() {
  const mode = document.getElementById("modoCotizador");
  if (!mode) return;
  mode.addEventListener("change", updateBuilderModeUI);
  ["indirectoBase","indirectoPorcentaje"].forEach(id => {
    const e = document.getElementById(id);
    e?.addEventListener("input", () => {
      if (id === "indirectoBase") fxActualizarBolsaBaseDesdeInput();
      recalcularTodo();
    });
  });
  ["metodoResicoDistribucion","metodoIndirectosDistribucion"].forEach(id => {
    const e = document.getElementById(id);
    e?.addEventListener("change", () => { renderBuilderAllocationTable(); recalcularTodo(); });
  });
  const applyAll = (key, value) => {
    conceptosBody.querySelectorAll("tr.lwq-item-row").forEach(row => ensureBuilderAllocation(row.dataset.rowId)[key] = value);
    renderBuilderAllocationTable(); recalcularTodo();
  };
  document.getElementById("btnSeleccionarTodosResico")?.addEventListener("click", () => applyAll("resico", true));
  document.getElementById("btnSeleccionarTodosIndirectos")?.addEventListener("click", () => applyAll("indirectos", true));
  document.getElementById("btnLimpiarAsignaciones")?.addEventListener("click", () => {
    applyAll("resico", false); applyAll("indirectos", false);
  });
  document.getElementById("btnExcelInterno")?.addEventListener("click", () => {
    if (validateBuilderExport()) exportarExcel(true);
  });
  updateBuilderModeUI();
}

const conceptosBody = document.getElementById("conceptosBody");

const QUOTE_UNITS = {
  PZA: "unitPiece", M: "unitMeter", ML: "unitLinearMeter", LOTE: "unitLot",
  JGO: "unitSet", SERV: "unitService", KG: "unitKilogram", H: "unitHour",
  DIA: "unitDay", M2: "unitArea", M3: "unitVolume", OTRO: "unitOther"
};


const btnAgregarFila = document.getElementById("btnAgregarFila");
const btnAgregarFilaTop = document.getElementById("btnAgregarFilaTop");
const btnPDF = document.getElementById("btnPDF");
let idiomaPDFSelect = document.getElementById("idiomaPDF");
const btnExcel = document.getElementById("btnExcel");
const btnNuevo = document.getElementById("btnNuevo");
const btnGuardar = document.getElementById("btnGuardar");
const btnCargar = document.getElementById("btnCargar");
const btnImportarExcel = document.getElementById("btnImportarExcel");

const inputImportarExcel = document.getElementById("inputImportarExcel");

const commercialNotesElements = {
  type: document.getElementById("notaTipoSuministro"),
  days: document.getElementById("notaDiasEntrega"),
  unit: document.getElementById("notaUnidadEntrega"),
  preview: document.getElementById("notasComercialesPreview"),
  notes: document.getElementById("notas"),
  status: document.getElementById("commercialNotesStatus"),
  regenerate: document.getElementById("btnRegenerarNotasComerciales"),
  append: document.getElementById("btnAgregarNotasComerciales"),
  replace: document.getElementById("btnReemplazarNotasComerciales"),
  options: {
    noCancellation: document.getElementById("notaNoCancelacion"),
    availability: document.getElementById("notaDisponibilidad"),
    noCivilWorks: document.getElementById("notaSinObraCivil"),
    extraWorks: document.getElementById("notaTrabajosExtra"),
    warranty: document.getElementById("notaGarantiaFabricante"),
    installationScope: document.getElementById("notaInstalacionLimitada")
  }
};

let commercialNotesStatusTimer = null;

function getCommercialSupplyLabel(type) {
  const keys = {
    servicio: "supplyService",
    material: "supplyMaterial",
    equipamiento: "supplyEquipment",
    mixto: "supplyMixed"
  };
  return t(keys[type] || "supplyEquipment");
}

function getCommercialDeliveryUnitLabel(unit, amount) {
  const isSingular = Number(amount) === 1;

  if (currentLanguage === "en") {
    if (unit === "semanas") return isSingular ? "week" : "weeks";
    if (unit === "naturales") return isSingular ? "calendar day" : "calendar days";
    return isSingular ? "business day" : "business days";
  }

  if (unit === "semanas") return isSingular ? "semana" : "semanas";
  if (unit === "naturales") return isSingular ? "día natural" : "días naturales";
  return isSingular ? "día hábil" : "días hábiles";
}

function getCommercialNotesBuilderState() {
  if (!commercialNotesElements.type) return null;

  return {
    type: commercialNotesElements.type.value || "equipamiento",
    days: Math.max(0, Number(commercialNotesElements.days?.value || 0)),
    unit: commercialNotesElements.unit?.value || "habiles",
    options: Object.fromEntries(
      Object.entries(commercialNotesElements.options).map(([key, element]) => [key, Boolean(element?.checked)])
    ),
    preview: commercialNotesElements.preview?.value || ""
  };
}

function buildCommercialNotesText() {
  const state = getCommercialNotesBuilderState();
  if (!state) return "";

  const supplyLabel = getCommercialSupplyLabel(state.type).toLocaleUpperCase(getCurrentLocale());
  const lines = [t("commercialConditionsHeading", { type: supplyLabel })];

  if (state.options.noCancellation) {
    lines.push(`• ${t(state.type === "servicio" ? "noCancellationServiceClause" : "noCancellationGoodsClause")}`);
  }

  if (state.days > 0) {
    const clauseKey = state.type === "servicio" ? "executionClause" : "deliveryClause";
    lines.push(`• ${t(clauseKey, {
      days: Number(state.days).toLocaleString(getCurrentLocale(), { maximumFractionDigits: 0 }),
      unit: getCommercialDeliveryUnitLabel(state.unit, state.days)
    })}`);
  }

  if (state.options.availability) lines.push(`• ${t("availabilityClause")}`);
  if (state.options.noCivilWorks) lines.push(`• ${t("civilWorksClause")}`);
  if (state.options.extraWorks) lines.push(`• ${t("extraWorksClause")}`);
  if (state.options.warranty) {
    lines.push(`• ${t(state.type === "servicio" ? "serviceWarrantyClause" : "warrantyClause")}`);
  }
  if (state.options.installationScope) lines.push(`• ${t("installationScopeClause")}`);

  return lines.join("\n");
}

function actualizarVistaNotasComerciales() {
  if (!commercialNotesElements.preview) return;
  commercialNotesElements.preview.value = buildCommercialNotesText();
}

function showCommercialNotesStatus(message, warning = false) {
  if (!commercialNotesElements.status) return;
  commercialNotesElements.status.textContent = message;
  commercialNotesElements.status.classList.toggle("is-warning", warning);
  clearTimeout(commercialNotesStatusTimer);
  commercialNotesStatusTimer = setTimeout(() => {
    commercialNotesElements.status.textContent = "";
    commercialNotesElements.status.classList.remove("is-warning");
  }, 3500);
}

function appendCommercialNotesToNotes() {
  const preview = String(commercialNotesElements.preview?.value || "").trim();
  const notesElement = commercialNotesElements.notes;
  if (!preview || !notesElement) {
    showCommercialNotesStatus(t("emptyCommercialPreview"), true);
    return;
  }

  const currentNotes = String(notesElement.value || "").trim();
  if (currentNotes.includes(preview)) {
    showCommercialNotesStatus(t("notesAlreadyIncluded"), true);
    return;
  }

  notesElement.value = currentNotes ? `${currentNotes}\n\n${preview}` : preview;
  notesElement.dispatchEvent(new Event("input", { bubbles: true }));
  showCommercialNotesStatus(t("notesAdded"));
}

function replaceNotesWithCommercialNotes() {
  const preview = String(commercialNotesElements.preview?.value || "").trim();
  const notesElement = commercialNotesElements.notes;
  if (!preview || !notesElement) {
    showCommercialNotesStatus(t("emptyCommercialPreview"), true);
    return;
  }

  if (String(notesElement.value || "").trim() && !confirm(t("replaceNotesConfirm"))) return;
  notesElement.value = preview;
  notesElement.dispatchEvent(new Event("input", { bubbles: true }));
  showCommercialNotesStatus(t("notesReplaced"));
}

function setCommercialNotesBuilderState(state = {}) {
  if (!commercialNotesElements.type) return;

  const validTypes = ["servicio", "material", "equipamiento", "mixto"];
  const validUnits = ["habiles", "naturales", "semanas"];
  commercialNotesElements.type.value = validTypes.includes(state.type) ? state.type : "equipamiento";
  commercialNotesElements.days.value = Number.isFinite(Number(state.days)) ? Math.max(0, Number(state.days)) : 10;
  commercialNotesElements.unit.value = validUnits.includes(state.unit) ? state.unit : "habiles";

  Object.entries(commercialNotesElements.options).forEach(([key, element]) => {
    if (!element) return;
    element.checked = state.options && Object.prototype.hasOwnProperty.call(state.options, key)
      ? Boolean(state.options[key])
      : true;
  });

  if (state.preview) {
    commercialNotesElements.preview.value = String(state.preview);
  } else {
    actualizarVistaNotasComerciales();
  }
}

function initializeCommercialNotesAssistant() {
  if (!commercialNotesElements.type) return;

  [commercialNotesElements.type, commercialNotesElements.days, commercialNotesElements.unit]
    .filter(Boolean)
    .forEach(element => {
      element.addEventListener("input", actualizarVistaNotasComerciales);
      element.addEventListener("change", actualizarVistaNotasComerciales);
    });

  Object.values(commercialNotesElements.options).filter(Boolean).forEach(element => {
    element.addEventListener("change", actualizarVistaNotasComerciales);
  });

  commercialNotesElements.regenerate?.addEventListener("click", actualizarVistaNotasComerciales);
  commercialNotesElements.append?.addEventListener("click", appendCommercialNotesToNotes);
  commercialNotesElements.replace?.addEventListener("click", replaceNotesWithCommercialNotes);
  actualizarVistaNotasComerciales();
}

/*
  Respaldo visual:
  Si el navegador carga un HTML anterior pero sí carga este script actualizado,
  este bloque inserta automáticamente el selector de idioma del PDF.
*/
function asegurarSelectorIdiomaPDF() {
  idiomaPDFSelect = document.getElementById("idiomaPDF");
  if (idiomaPDFSelect) return idiomaPDFSelect;

  const targetButton = document.getElementById("btnPDF");
  if (!targetButton) return null;

  const wrapper = document.createElement("div");
  wrapper.id = "pdfExportCard";
  wrapper.className = "pdf-export-card";
  wrapper.innerHTML = `
    <label for="idiomaPDF">
      <span data-i18n="pdfLanguage">${t("pdfLanguage")}</span>
      <strong data-i18n="pdfChooseFormat">${t("pdfChooseFormat")}</strong>
    </label>
    <select id="idiomaPDF" aria-label="${t("pdfLanguage")}">
      <option value="current" data-i18n="pdfCurrent">${t("pdfCurrent")}</option>
      <option value="es" data-i18n="pdfSpanish">${t("pdfSpanish")}</option>
      <option value="en" data-i18n="pdfEnglish">${t("pdfEnglish")}</option>
      <option value="both" data-i18n="pdfBoth">${t("pdfBoth")}</option>
    </select>
    <small data-i18n="pdfBothHelp">${t("pdfBothHelp")}</small>
  `;

  targetButton.parentNode.insertBefore(wrapper, targetButton);
  idiomaPDFSelect = wrapper.querySelector("#idiomaPDF");
  return idiomaPDFSelect;
}

asegurarSelectorIdiomaPDF();

const subtotalEl = document.getElementById("subtotal");
const subtotalBrutoEl = document.getElementById("subtotalBruto");
const descuentoConceptosMontoEl = document.getElementById("descuentoConceptosMonto");
const descuentoConceptosPorcentajeEl = document.getElementById("descuentoConceptosPorcentaje");
const descuentoTotalMontoEl = document.getElementById("descuentoTotalMonto");
const descuentoTotalPorcentajeEl = document.getElementById("descuentoTotalPorcentaje");
const descuentoMontoEl = document.getElementById("descuentoMonto");
const ivaMontoEl = document.getElementById("ivaMonto");
const totalEl = document.getElementById("total");
const anticipoMontoEl = document.getElementById("anticipoMonto");

const isrResicoMontoEl = document.getElementById("isrResicoMonto");
const netoResicoEl = document.getElementById("netoResico");

const resConceptos = document.getElementById("resConceptos");
const resSubtotal = document.getElementById("resSubtotal");
const resDescuentoConceptos = document.getElementById("resDescuentoConceptos");
const resIVA = document.getElementById("resIVA");
const resTotal = document.getElementById("resTotal");

const ivaInput = document.getElementById("iva");
const descuentoGeneralInput = document.getElementById("descuentoGeneral");
const anticipoInput = document.getElementById("anticipo");
const isrResicoInput = document.getElementById("isrResico");

document.getElementById("fecha").valueAsDate = new Date();

function aplicarDatosEmpresaPorDefecto(options = {}) {
  const overwrite = options.overwrite === true;

  const campos = [
    { id: "empresa", value: DEFAULT_EMPRESA },
    { id: "correoEmpresa", value: DEFAULT_CORREO_EMPRESA },
    { id: "telefonoEmpresa", value: DEFAULT_TELEFONO_EMPRESA },
    { id: "sitioEmpresa", value: DEFAULT_SITIO_EMPRESA },
    { id: "ciudadEmpresa", value: DEFAULT_CIUDAD_EMPRESA },
    { id: "moneda", value: DEFAULT_MONEDA }
  ];

  campos.forEach(item => {
    const el = document.getElementById(item.id);
    if (!el) return;

    if (overwrite || !String(el.value || "").trim()) {
      el.value = item.value;
    }
  });
}

function formatMoney(value) {
  const moneda = document.getElementById("moneda").value || "MXN";
  return new Intl.NumberFormat(getCurrentLocale(), {
    style: "currency",
    currency: moneda,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(value) || 0);
}

function getCurrencyLabel() {
  const moneda = document.getElementById("moneda").value || "MXN";
  return moneda === "USD" ? t("currencyUSD") : t("currencyMXN");
}

// Con USD convertido, usar los decimales de precio unitario necesarios
// para evitar diferencias aparentes al multiplicar cantidad x unitario.
// Conserva el formato original de 2 decimales para MXN y valores exactos.
function formatUnitMoney(value, quantity = 1, discountPercent = 0) {
  if (quoteCurrency !== "USD") return formatMoney(value);
  const unitPrice = Number(value) || 0;
  const multiplier = Math.max(0, Number(quantity) || 0) *
    Math.max(0, 1 - (Number(discountPercent) || 0) / 100);
  for (const digits of [2, 4, 6, 8]) {
    const printedUnitPrice = Number(unitPrice.toFixed(digits));
    if (digits === 8 || Math.abs(printedUnitPrice - unitPrice) * multiplier <= 0.0049) {
      return new Intl.NumberFormat(getCurrentLocale(), {
        style: "currency", currency: "USD",
        minimumFractionDigits: 2, maximumFractionDigits: digits
      }).format(printedUnitPrice);
    }
  }
  return formatMoney(unitPrice);
}

function formatPercent(value) {
  const numero = parseFloat(value);
  const safeNumber = isNaN(numero) ? 0 : Math.max(0, Math.min(100, numero));

  if (Number.isInteger(safeNumber)) {
    return String(safeNumber);
  }

  return safeNumber.toFixed(2).replace(/\.?0+$/, "");
}

function getAnticipoComercialLabel(anticipo) {
  const porcentaje = Math.max(0, Math.min(100, parseFloat(anticipo) || 0));

  if (porcentaje >= 100) {
    return t("singlePayment100");
  }

  return t("depositOf", { percent: formatPercent(porcentaje) });
}

function getMetodoPagoInfo(anticipo) {
  const porcentaje = Math.max(0, Math.min(100, parseFloat(anticipo) || 0));

  if (porcentaje >= 100) {
    return {
      clave: "PUE",
      descripcion: t("paymentSingleDescription"),
      label: DEFAULT_METODO_PAGO_UNICO
    };
  }

  return {
    clave: "PPD",
    descripcion: t("paymentInstallmentsDescription"),
    label: DEFAULT_METODO_PAGO_PARCIALIDADES
  };
}

function actualizarResumenPago(anticipo, total, anticipoMonto) {
  const pagoInfo = getMetodoPagoInfo(anticipo);
  const anticipoLabel = getAnticipoComercialLabel(anticipo);
  const saldoPendiente = Math.max((Number(total) || 0) - (Number(anticipoMonto) || 0), 0);

  const anticipoLabelEl = document.getElementById("anticipoLabel");
  const metodoPagoEl = document.getElementById("metodoPago");
  const metodoPagoDetalleEl = document.getElementById("metodoPagoDetalle");

  if (anticipoLabelEl) anticipoLabelEl.textContent = anticipoLabel;
  if (metodoPagoEl) metodoPagoEl.value = pagoInfo.label;

  if (metodoPagoDetalleEl) {
    metodoPagoDetalleEl.classList.toggle("payment-single", pagoInfo.clave === "PUE");
    metodoPagoDetalleEl.textContent = pagoInfo.clave === "PUE"
      ? t("with100Single", { total: formatMoney(total) })
      : t("depositBalanceDetail", { deposit: anticipoLabel, balance: formatMoney(saldoPendiente) });
  }

  return {
    ...pagoInfo,
    anticipoLabel,
    saldoPendiente
  };
}

function parsePercentValue(value) {
  if (value === undefined || value === null) return null;

  const rawValue = String(value).replace(",", ".").trim();
  if (!rawValue) return null;

  const match = rawValue.match(/-?\d+(\.\d+)?/);
  if (!match) return null;

  const parsed = parseFloat(match[0]);
  if (isNaN(parsed)) return null;

  return parsed;
}

function setPercentFieldIfExists(id, value, options = {}) {
  const parsed = parsePercentValue(value);

  if (parsed === null) return;
  if (parsed < 0 || parsed > 100) return;

  setFieldIfExists(id, parsed, options);
}

function getCurrentYear() {
  return new Date().getFullYear();
}

function getNextFolioNumber(year) {
  const key = `linkwich_folio_counter_${year}`;
  const saved = Number.parseInt(localStorage.getItem(key) || "0", 10);
  const floor = Number(year) === 2026 ? 1113 : 0;
  const current = Math.max(floor, Number.isSafeInteger(saved) ? saved : 0);
  const next = current + 1;
  localStorage.setItem(key, String(next));
  return next;
}

function buildFolio(year, sequence) {
  return `COT-${year}-${String(sequence).padStart(4, "0")}`;
}

function registrarFolioExistente(folio) {
  const match = /^COT-(\d{4})[.-](\d+)$/i.exec(String(folio || "").trim());
  if (!match) return;
  const key = `linkwich_folio_counter_${match[1]}`;
  const n = Number(match[2]);
  const saved = Number.parseInt(localStorage.getItem(key) || "0", 10);
  if (Number.isSafeInteger(n) && n > (Number.isSafeInteger(saved) ? saved : 0)) localStorage.setItem(key, String(n));
}

function generarNuevoFolio() {
  registrarFolioExistente(document.getElementById("folio").value);
  const year = getCurrentYear();
  const nextNumber = getNextFolioNumber(year);
  const folio = buildFolio(year, nextNumber);
  document.getElementById("folio").value = folio;
  return folio;
}

function formatearFechaVisual(fechaStr) {
  if (!fechaStr) return "-";

  const partes = String(fechaStr).split("-");
  if (partes.length !== 3) return fechaStr;

  const [yyyy, mm, dd] = partes;
  return currentLanguage === "en" ? `${mm}/${dd}/${yyyy}` : `${dd}/${mm}/${yyyy}`;
}

function calcularFechaExpiracion(fechaStr, vigenciaDias) {
  if (!fechaStr) return "-";

  const partes = String(fechaStr).split("-");
  if (partes.length !== 3) return "-";

  const anio = parseInt(partes[0], 10);
  const mes = parseInt(partes[1], 10) - 1;
  const dia = parseInt(partes[2], 10);
  const dias = parseInt(vigenciaDias, 10) || 0;

  const fecha = new Date(anio, mes, dia);
  if (isNaN(fecha.getTime())) return "-";

  fecha.setDate(fecha.getDate() + dias);

  const dd = String(fecha.getDate()).padStart(2, "0");
  const mm = String(fecha.getMonth() + 1).padStart(2, "0");
  const yyyy = fecha.getFullYear();

  return currentLanguage === "en" ? `${mm}/${dd}/${yyyy}` : `${dd}/${mm}/${yyyy}`;
}

function getResicoTablaMode() {
  const el = document.getElementById("resicoTabla");
  return el ? (el.value || "mensual") : "mensual";
}

function getResicoRateInfo(baseAntesIVA, mode = getResicoTablaMode()) {
  // Los tramos fiscales son MXN incluso si la cotización está expresada en USD.
  const baseCotizacion = Number(baseAntesIVA) || 0;
  const base = quoteCurrency === "USD"
    ? (getFXRate() ? baseCotizacion * getFXRate() : 0)
    : baseCotizacion;

  const tablas = {
    mensual: [
      { limite: 25000.00, tasa: 1.00, etiqueta: t("limitMonthly25") },
      { limite: 50000.00, tasa: 1.10, etiqueta: t("limitMonthly50") },
      { limite: 83333.33, tasa: 1.50, etiqueta: t("limitMonthly83333") },
      { limite: 208333.33, tasa: 2.00, etiqueta: t("limitMonthly208333") },
      { limite: 3500000.00, tasa: 2.50, etiqueta: t("limitMonthly3500000") }
    ],
    anual: [
      { limite: 300000.00, tasa: 1.00, etiqueta: t("limitAnnual300") },
      { limite: 600000.00, tasa: 1.10, etiqueta: t("limitAnnual600") },
      { limite: 1000000.00, tasa: 1.50, etiqueta: t("limitAnnual1000") },
      { limite: 2500000.00, tasa: 2.00, etiqueta: t("limitAnnual2500") },
      { limite: 3500000.00, tasa: 2.50, etiqueta: t("limitAnnual3500") }
    ]
  };

  if (base <= 0) {
    return { mode, tasa: 0, tasaDecimal: 0, etiqueta: t("taxableNone"), excedeLimite: false };
  }

  const tabla = tablas[mode] || tablas.mensual;
  const tramo = tabla.find(item => base <= item.limite);

  if (!tramo) {
    return { mode, tasa: 2.50, tasaDecimal: 0.025, etiqueta: t("resicoExceeds"), excedeLimite: true };
  }

  return {
    mode,
    tasa: tramo.tasa,
    tasaDecimal: tramo.tasa / 100,
    etiqueta: tramo.etiqueta,
    excedeLimite: false
  };
}

// V6: solo se transforma el precio de venta en memoria, nunca el costo MXN protegido.
function leerPrecioMayorista(row, costo) {
  const ivaInput = row.querySelector(".iva-mayorista");
  const gananciaInput = row.querySelector(".ganancia-pct");
  const ivaMayorista = Number(ivaInput?.value || 0);
  const gananciaPct = Number(gananciaInput?.value || 0);
  const ivaValido = !ivaInput?.validity.badInput && Number.isFinite(ivaMayorista) && ivaMayorista >= 0 && ivaMayorista <= 100;
  const gananciaValida = !gananciaInput?.validity.badInput && Number.isFinite(gananciaPct) && gananciaPct >= 0;
  const calculado = costo * (1 + (ivaValido ? ivaMayorista : 0) / 100) * (1 + (gananciaValida ? gananciaPct : 0) / 100);
  const valido = ivaValido && gananciaValida && Number.isFinite(calculado);
  return { ivaMayorista, gananciaPct, valido, precio: isConstructionMode() || !valido ? costo : calculado };
}
function obtenerGananciaPorConcepto(item, builderMode = false) {
  if (!item || builderMode) return { unit: 0, line: 0 };
  const cost = Number(item.costoUnitario), vat = Number(item.ivaMayorista), pct = Number(item.gananciaPct), qty = Number(item.cantidad);
  if (![cost, vat, pct, qty].every(Number.isFinite) || cost < 0 || vat < 0 || vat > 100 || pct < 0 || qty < 0) return { unit: 0, line: 0 };
  const unit = cost * (1 + vat / 100) * (pct / 100);
  const line = unit * qty;
  return Number.isFinite(unit) && Number.isFinite(line) ? { unit, line } : { unit: 0, line: 0 };
}
function obtenerGananciaTotal(conceptos, builderMode = false) {
  return conceptos.reduce((sum, item) => sum + obtenerGananciaPorConcepto(item, builderMode).line, 0);
}
function validarPreciosMayorista() {
  if (isConstructionMode()) return true;
  const invalidas = [...conceptosBody.querySelectorAll("tr.lwq-item-row")].map((row, i) =>
    leerPrecioMayorista(row, Number(row.querySelector(".precio").value) || 0).valido ? null : i + 1
  ).filter(n => n !== null);
  if (!invalidas.length) return true;
  alert(t("supplierPricingInvalid", {rows: invalidas.join(", #")}));
  return false;
}
function leerConceptosDesdeTabla() {
  const rows = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];

  return rows.map((row, i) => {
    const cantidad = parseFloat(row.querySelector(".cantidad").value) || 0;
    const costoUnitario = parseFloat(row.querySelector(".precio").value) || 0;
    const mayorista = leerPrecioMayorista(row, costoUnitario);
    const precio = mayorista.precio;
    const descuentoInput = row.querySelector(".descuento");
    const descuentoPreciso = parseFloat(descuentoInput?.dataset.preciseDiscount);
    const descuentoCapturado = Number.isFinite(descuentoPreciso)
      ? descuentoPreciso
      : (parseFloat(descuentoInput?.value) || 0);
    const descuento = Math.max(0, Math.min(100, descuentoCapturado));

    const importeBruto = cantidad * precio;
    const descuentoMonto = importeBruto * (descuento / 100);
    const importe = importeBruto - descuentoMonto;

    return {
      no: i + 1,
      rowId: row.dataset.rowId || "",
      ...lwqReadCatalogFields(row),
      partida: row.querySelector(".partida")?.value.trim() || "",
      unidad: row.querySelector(".unidad")?.value || "PZA",
      concepto: row.querySelector(".concepto").value.trim(),
      cantidad,
      precio,
      costoUnitario,
      ivaMayorista: mayorista.ivaMayorista,
      gananciaPct: mayorista.gananciaPct,
      descuento,
      importeBruto,
      descuentoMonto,
      importe
    };
  });
}

function calcularResumenDescuentosPorConcepto(conceptos) {
  const subtotalBruto = conceptos.reduce((acc, item) => {
    const cantidad = Number(item.cantidad) || 0;
    const precio = Number(item.precio) || 0;
    return acc + (cantidad * precio);
  }, 0);

  const descuentoMonto = conceptos.reduce((acc, item) => {
    const cantidad = Number(item.cantidad) || 0;
    const precio = Number(item.precio) || 0;
    const descuento = Math.max(0, Math.min(100, Number(item.descuento) || 0));
    return acc + ((cantidad * precio) * (descuento / 100));
  }, 0);

  const subtotalNeto = subtotalBruto - descuentoMonto;
  const porcentaje = subtotalBruto > 0 ? (descuentoMonto / subtotalBruto) * 100 : 0;

  return {
    subtotalBruto,
    descuentoMonto,
    subtotalNeto,
    porcentaje
  };
}

function actualizarSelectorConceptoResico(conceptos) {
  const select = document.getElementById("resicoConceptoIndex");
  if (!select) return 0;

  const previousValue = select.value;
  select.innerHTML = "";

  conceptos.forEach((item, index) => {
    const opt = document.createElement("option");
    opt.value = String(index);
    const nombre = item.concepto || t("itemN", { n: index + 1 });
    opt.textContent = `#${index + 1} - ${nombre.substring(0, 55)}${nombre.length > 55 ? "..." : ""}`;
    select.appendChild(opt);
  });

  if (!conceptos.length) {
    const opt = document.createElement("option");
    opt.value = "0";
    opt.textContent = t("noItems");
    select.appendChild(opt);
    select.disabled = true;
    return 0;
  }

  const previousIndex = parseInt(previousValue, 10);
  const nextIndex = !isNaN(previousIndex) && previousIndex >= 0 && previousIndex < conceptos.length
    ? previousIndex
    : 0;

  select.value = String(nextIndex);
  select.disabled = conceptos.length <= 1;
  return nextIndex;
}

function getSelectedResicoConceptIndex(conceptosLength) {
  const select = document.getElementById("resicoConceptoIndex");
  if (!select || !conceptosLength) return 0;

  const selected = parseInt(select.value, 10);
  if (isNaN(selected) || selected < 0 || selected >= conceptosLength) return 0;

  return selected;
}

function aplicarCargoResicoAConceptos(conceptos, cargoAntesDescuentoGeneral, selectedIndex) {
  const adjusted = conceptos.map(item => ({ ...item }));
  const cargo = Number(cargoAntesDescuentoGeneral) || 0;

  if (!adjusted.length || cargo <= 0) return adjusted;

  const index = selectedIndex >= 0 && selectedIndex < adjusted.length ? selectedIndex : 0;
  const item = adjusted[index];

  const cantidadSegura = item.cantidad > 0 ? item.cantidad : 1;
  const factorDescuentoConcepto = Math.max(0.0001, 1 - ((Number(item.descuento) || 0) / 100));
  const incrementoPrecioUnitario = cargo / cantidadSegura / factorDescuentoConcepto;

  item.cantidad = cantidadSegura;
  item.precio = (Number(item.precio) || 0) + incrementoPrecioUnitario;

  const importeBruto = item.cantidad * item.precio;
  const descuentoSeguro = Math.max(0, Math.min(100, Number(item.descuento) || 0));
  const descuentoMonto = importeBruto * (descuentoSeguro / 100);

  item.descuento = descuentoSeguro;
  item.importeBruto = importeBruto;
  item.descuentoMonto = descuentoMonto;
  item.importe = importeBruto - descuentoMonto;

  adjusted[index] = item;
  return adjusted;
}

function calcularDatosFinancieros(options = {}) {
  const actualizarUI = options.actualizarUI === true;
  const rows = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];

  const conceptosBase = leerConceptosDesdeTabla();

  if (actualizarUI) {
    rows.forEach((row, index) => {
      const moveButton = row.querySelector(".row-number");
      moveButton.textContent = "⠿ " + (index + 1);
      moveButton.title = t("moveConceptHelp");
      moveButton.setAttribute("aria-label", t("itemN", { n: index + 1 }) + ". " + moveButton.title);
      row.querySelector(".importe-cell").textContent = formatMoney(conceptosBase[index]?.importe || 0);
    });
  }

  actualizarSelectorConceptoResico(conceptosBase);
  const resicoConceptoIndex = getSelectedResicoConceptIndex(conceptosBase.length || 0);

  const resumenConceptosBase = calcularResumenDescuentosPorConcepto(conceptosBase);
  const subtotalBrutoBase = resumenConceptosBase.subtotalBruto;
  const descuentoConceptosBase = resumenConceptosBase.descuentoMonto;
  const descuentoConceptosPorcentajeBase = resumenConceptosBase.porcentaje;
  const subtotalBase = resumenConceptosBase.subtotalNeto;

  const descuentoGeneral = parseFloat(descuentoGeneralInput.value) || 0;
  const iva = parseFloat(ivaInput.value) || 0;
  const anticipo = parseFloat(anticipoInput.value) || 0;

  const factorDescuentoGeneral = Math.max(0, 1 - (descuentoGeneral / 100));
  const descuentoMontoBase = subtotalBase * (descuentoGeneral / 100);
  const subtotalConDescuentoBase = subtotalBase - descuentoMontoBase;
  const descuentoTotalBase = descuentoConceptosBase + descuentoMontoBase;
  const descuentoTotalPorcentajeBase = subtotalBrutoBase > 0
    ? (descuentoTotalBase / subtotalBrutoBase) * 100
    : 0;

  const builderMode = isConstructionMode();
  const builder = builderMode
    ? prepareBuilderCalculation(conceptosBase, factorDescuentoGeneral, subtotalConDescuentoBase)
    : null;
  const resicoInfo = getResicoRateInfoAplicada(subtotalConDescuentoBase, builderMode, builder?.rateInfo || null);

  /*
    RESICO AUTOMÁTICO INTERNO:
    - Base: subtotal antes de IVA, después de descuentos.
    - No aparece como impuesto en el PDF.
    - Se integra al concepto seleccionado para que el total del cliente ya lo contemple.
    - Se usa gross-up para que el impuesto estimado quede cubierto al subir el precio.
  */
  const isrResicoMonto = builderMode
    ? builder.resicoAmount
    : (subtotalConDescuentoBase > 0 && resicoInfo.tasaDecimal > 0 && resicoInfo.tasaDecimal < 1
      ? subtotalConDescuentoBase * (resicoInfo.tasaDecimal / (1 - resicoInfo.tasaDecimal))
      : 0);

  // Centavos cerrados para el modo estándar: se valida que no sobre ni falte un centavo.
  const resicoMontoFinal = builderMode ? isrResicoMonto : amountCents(isrResicoMonto) / 100;
  const cargoResicoAntesDescuentoGeneral = factorDescuentoGeneral > 0
    ? resicoMontoFinal / factorDescuentoGeneral
    : resicoMontoFinal;
  const standardResico = builderMode ? null
    : prepareStandardResicoAllocation(conceptosBase, resicoMontoFinal, factorDescuentoGeneral, resicoConceptoIndex);
  if (standardResico && resicoInfo.errorManual) standardResico.issues.unshift(resicoInfo.errorManual);
  const conceptosCliente = builderMode
    ? builder.finalItems
    : applyBuilderAllocations(conceptosBase, standardResico.allocations.map(entry => ({
        index:entry.index,
        amount:factorDescuentoGeneral > 0 ? entry.amount / factorDescuentoGeneral : 0
      })));

  const resumenConceptosCliente = calcularResumenDescuentosPorConcepto(conceptosCliente);
  const subtotalBruto = resumenConceptosCliente.subtotalBruto;
  const descuentoConceptosMonto = resumenConceptosCliente.descuentoMonto;
  const descuentoConceptosPorcentaje = resumenConceptosCliente.porcentaje;
  const subtotal = resumenConceptosCliente.subtotalNeto;

  const descuentoMonto = subtotal * (descuentoGeneral / 100);
  const subtotalConDescuento = subtotal - descuentoMonto;
  const descuentoTotalMonto = descuentoConceptosMonto + descuentoMonto;
  const descuentoTotalPorcentaje = subtotalBruto > 0
    ? (descuentoTotalMonto / subtotalBruto) * 100
    : 0;

  const ivaMonto = builderMode ? amountCents(subtotalConDescuento * (iva / 100)) / 100 : subtotalConDescuento * (iva / 100);
  const total = builderMode ? amountCents(subtotalConDescuento + ivaMonto) / 100 : subtotalConDescuento + ivaMonto;
  const netoEstimadoResico = total - resicoMontoFinal;
  const anticipoMonto = total * (anticipo / 100);
  const pagoInfoDetalle = actualizarResumenPago(anticipo, total, anticipoMonto);
  const saldoPendiente = Math.max(total - anticipoMonto, 0);

  if (actualizarUI) {
    if (isrResicoInput) {
      const habilitarManual = !builderMode && resicoInfo.manual;
      isrResicoInput.readOnly = !habilitarManual;
      if (!habilitarManual) {
        isrResicoInput.value = formatPercent(resicoInfo.tasa);
      } else if (document.activeElement !== isrResicoInput ||
                 String(isrResicoInput.value) !== String(resicoTasaManualCapturada ?? resicoInfo.tasa)) {
        // Al volver del modo Constructoras, restaurar el porcentaje manual
        // aunque el input haya conservado el foco del navegador.
        isrResicoInput.value = String(resicoTasaManualCapturada ?? resicoInfo.tasa);
      }
      isrResicoInput.classList.toggle("lwq-resico-rate-invalid", !!resicoInfo.errorManual);
      isrResicoInput.setAttribute("aria-invalid", resicoInfo.errorManual ? "true" : "false");
    }
    const resicoRateValidationEl = document.getElementById("resicoRateValidation");
    if (resicoRateValidationEl) resicoRateValidationEl.textContent = resicoInfo.errorManual || "";

    const resicoDetalleEl = document.getElementById("resicoDetalle");
    if (resicoDetalleEl) {
      const modoLabel = resicoInfo.mode === "anual" ? t("annualTable") : t("monthlyTable");
      const concepto = conceptosBase[resicoConceptoIndex]?.concepto || t("itemN", { n: resicoConceptoIndex + 1 });
      const extra = resicoInfo.excedeLimite ? t("importantResico") : "";
      const detalleTasa = resicoInfo.manual
        ? `${t("rate")} ${formatPercent(resicoInfo.tasa)}% (${t("resicoRateManualDetail", {rate: formatPercent(resicoInfo.tasaAutomatica)})})`
        : `${t("rate")} ${formatPercent(resicoInfo.tasa)}%`;
      resicoDetalleEl.textContent = builderMode
        ? `${t("baseBeforeVat")}: ${formatMoney(subtotalConDescuentoBase + builder.totalIndirectos)} | ${modoLabel} | ${detalleTasa} | ${builder.resicoAlloc.length} ${t("items")}.${extra}`
        : `${t("baseBeforeVat")}: ${formatMoney(subtotalConDescuentoBase)} | ${modoLabel} | ${detalleTasa} | ${standardResico.mode === "unico" ? `${t("integratedInto")} #${resicoConceptoIndex + 1}: ${concepto || t("noDescription")}` : `${standardResico.selectedCount} ${t("items")}`}.${extra}`;
    }

    const resicoConceptoResumenEl = document.getElementById("resicoConceptoResumen");
    if (resicoConceptoResumenEl) {
      resicoConceptoResumenEl.textContent = builderMode
        ? `${builder.resicoAlloc.length} ${t("items")}`
        : (standardResico.mode === "unico" ? (conceptosBase.length ? t("itemN", { n: resicoConceptoIndex + 1 }) : t("noItems")) : `${standardResico.selectedCount} ${t("items")}`);
    }
  }

  return {
    conceptosBase,
    conceptos: conceptosCliente,
    builderMode,
    standardResico,
    builderTotalIndirectos: builderMode ? builder.totalIndirectos : 0,
    builderBreakdown: builderMode ? builder.detailed : {},
    builderIssues: builderMode ? builder.issues : [],
    builderResicoAlloc: builderMode ? builder.resicoAlloc : [],
    builderIndirectAlloc: builderMode ? builder.indirectAlloc : [],
    resicoConceptoIndex,
    resicoTabla: resicoInfo.mode,
    resicoTasa: resicoInfo.tasa,
    resicoModoTasa: builderMode ? "automatico" : getResicoModoTasa(),
    resicoTasaManual: resicoTasaManualCapturada,
    resicoTasaAutomatica: resicoInfo.tasaAutomatica,
    resicoEtiqueta: resicoInfo.etiqueta,
    resicoExcedeLimite: resicoInfo.excedeLimite,

    subtotalBrutoBase,
    descuentoConceptosBase,
    descuentoConceptosPorcentajeBase,
    subtotalBase,
    descuentoMontoBase,
    subtotalConDescuentoBase,
    descuentoTotalBase,
    descuentoTotalPorcentajeBase,
    cargoResicoAntesDescuentoGeneral,

    subtotalBruto,
    descuentoConceptosMonto,
    descuentoConceptosPorcentaje,
    subtotal,
    descuentoGeneral,
    descuentoMonto,
    descuentoTotalMonto,
    descuentoTotalPorcentaje,
    iva,
    ivaMonto,
    isrResico: resicoInfo.tasa,
    isrResicoMonto: resicoMontoFinal,
    total,
    netoEstimadoResico,
    anticipo,
    anticipoMonto,
    metodoPagoClave: pagoInfoDetalle.clave,
    metodoPagoDescripcion: pagoInfoDetalle.descripcion,
    metodoPago: pagoInfoDetalle.label,
    anticipoLabel: pagoInfoDetalle.anticipoLabel,
    saldoPendiente
  };
}

const pdfImageList = document.getElementById("pdfImageList");
const pdfImageInput = document.getElementById("pdfImageInput");
const pdfImageLayout = document.getElementById("pdfImageLayout");
const pdfImageColumnGap = 8;
const pdfImageAlignments = { left: 0, center: 0.5, right: 1 };
const pdfImageMaxHeight = 150;
const pdfImageContentWidth = 182;
let pdfImages = [];
let pdfImageRevision = 0;
let draggedConceptRow = null;

function moveConceptRow(row, target, after) {
  if (!target || row === target) return;
  const items = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];
  const selectedRow = items[getSelectedResicoConceptIndex(items.length)];
  conceptosBody.querySelectorAll(".lwq-section-row, .lwq-note-row").forEach(el => el.remove());
  const destination = after ? target.nextElementSibling : target;
  if (destination === row || row.nextElementSibling === destination) { lwqRenderSections(); return; }
  conceptosBody.insertBefore(row, destination);
  const selector = document.getElementById("resicoConceptoIndex");
  if (selector && selectedRow) selector.value = String([...conceptosBody.querySelectorAll("tr.lwq-item-row")].indexOf(selectedRow));
  renderBuilderAllocationTable();
  recalcularTodo();
}

conceptosBody.addEventListener("dragover", event => {
  if (!draggedConceptRow || !event.target.closest("tr.lwq-item-row")) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
});

conceptosBody.addEventListener("drop", event => {
  const target = event.target.closest("tr.lwq-item-row");
  if (!draggedConceptRow || !target) return;
  event.preventDefault();
  const bounds = target.getBoundingClientRect();
  moveConceptRow(draggedConceptRow, target, event.clientY > bounds.top + bounds.height / 2);
});

function renderPdfImages() {
  if (!pdfImageList) return;
  pdfImageList.replaceChildren();
  const paired = pdfImageLayout.value === "2";
  pdfImageList.classList.toggle("lwq-pdf-images-paired", paired);
  pdfImages.forEach((image, index) => {
    const inPair = paired && (index % 2 === 1 || index + 1 < pdfImages.length);
    const columnWidth = inPair ? (pdfImageContentWidth - pdfImageColumnGap) / 2 : pdfImageContentWidth;
    const card = document.createElement("article");
    card.className = "lwq-pdf-image";
    const stage = document.createElement("div");
    stage.className = "lwq-image-stage";
    const frame = document.createElement("div");
    frame.className = "lwq-image-frame";
    frame.dataset.alignment = image.alignment;
    const preview = document.createElement("img");
    preview.src = image.src;
    preview.alt = image.title;
    preview.draggable = false;
    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "lwq-image-resize";
    handle.textContent = "↘";
    handle.title = t("pdfImageResize");
    handle.setAttribute("aria-label", handle.title);

    const maxWidth = Math.min(100, (pdfImageMaxHeight / columnWidth) * image.ratio * 100);
    const setWidth = width => {
      image.width = Math.max(Math.min(10, maxWidth), Math.min(maxWidth, width));
      frame.style.width = Math.min(maxWidth, image.width) + "%";
    };
    frame.style.width = Math.min(maxWidth, image.width) + "%";

    let resize = null;
    handle.addEventListener("pointerdown", event => {
      if (event.button !== 0 || resize) return;
      const stageWidth = stage.getBoundingClientRect().width;
      if (!stageWidth) return;
      event.preventDefault();
      handle.focus();
      handle.setPointerCapture(event.pointerId);
      resize = { id: event.pointerId, x: event.clientX, width: Math.min(maxWidth, image.width), stageWidth };
    });
    handle.addEventListener("pointermove", event => {
      if (resize?.id !== event.pointerId) return;
      setWidth(resize.width + 100 * (event.clientX - resize.x) / resize.stageWidth);
    });
    handle.addEventListener("lostpointercapture", () => { resize = null; });
    handle.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      setWidth(Math.min(maxWidth, image.width) + (event.key === "ArrowRight" ? 5 : -5));
    });

    frame.append(preview, handle);
    stage.append(frame);
    card.append(stage);

    const alignmentLabel = document.createElement("label");
    alignmentLabel.className = "field";
    const alignmentText = document.createElement("span");
    alignmentText.textContent = t("pdfImageAlignment");
    const alignmentSelect = document.createElement("select");
    for (const [value, label] of [
      ["left", "pdfImageLeft"], ["center", "pdfImageCenter"], ["right", "pdfImageRight"]
    ]) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = t(label);
      alignmentSelect.append(option);
    }
    alignmentSelect.value = image.alignment;
    alignmentSelect.addEventListener("change", () => {
      image.alignment = alignmentSelect.value;
      frame.dataset.alignment = image.alignment;
    });
    alignmentLabel.append(alignmentText, alignmentSelect);
    card.append(alignmentLabel);

    for (const [field, key, limit] of [
      ["title", "pdfImageTitle", 120],
      ["description", "pdfImageDescription", 700]
    ]) {
      const label = document.createElement("label");
      label.className = "field";
      const name = document.createElement("span");
      name.textContent = t(key);
      const input = document.createElement(field === "title" ? "input" : "textarea");
      input.maxLength = limit;
      if (field === "description") input.rows = 2;
      input.value = image[field];
      input.addEventListener("input", () => {
        image[field] = input.value;
        if (field === "title") preview.alt = image.title;
      });
      label.append(name, input);
      card.append(label);
    }

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "btn-delete";
    remove.textContent = t("delete");
    remove.addEventListener("click", () => {
      pdfImages = pdfImages.filter(item => item !== image);
      renderPdfImages();
    });
    card.append(remove);
    pdfImageList.append(card);
  });
}

function isValidPdfImage(image) {
  return image && typeof image.src === "string"
    && /^data:image\/(?:jpeg|png);base64,[a-z0-9+/]+={0,2}$/i.test(image.src)
    && Number.isFinite(image.ratio) && image.ratio > 0 && image.ratio <= 1600
    && Number.isFinite(image.width);
}

function restorePdfImages(images, columns) {
  pdfImageRevision++;
  if (pdfImageLayout) pdfImageLayout.value = columns === 2 ? "2" : "1";
  pdfImages = (Array.isArray(images) ? images : [])
    .filter(isValidPdfImage)
    .map(image => ({
      src: image.src,
      ratio: image.ratio,
      width: Math.max(Math.min(10, pdfImageMaxHeight / pdfImageContentWidth * image.ratio * 100), Math.min(100, image.width)),
      alignment: Object.hasOwn(pdfImageAlignments, image.alignment) ? image.alignment : "left",
      title: String(image.title || "").slice(0, 120),
      description: String(image.description || "").slice(0, 700)
    }));
  renderPdfImages();
}

pdfImageLayout?.addEventListener("change", renderPdfImages);

pdfImageInput?.addEventListener("change", async () => {
  const files = Array.from(pdfImageInput.files);
  const revision = pdfImageRevision;
  const status = document.getElementById("pdfImageStatus");
  pdfImageInput.value = "";
  pdfImageInput.disabled = true;
  status.textContent = "";
  let failed = 0;
  try {
    for (const file of files) {
      const url = URL.createObjectURL(file);
      try {
        if (!/^image\/(?:jpeg|png|webp)$/i.test(file.type)) throw new Error("Unsupported image");
        const source = new Image();
        source.src = url;
        await source.decode();
        if (revision !== pdfImageRevision) break;
        const scale = Math.min(1, 1600 / Math.max(source.naturalWidth, source.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(source.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(source.naturalHeight * scale));
        const context = canvas.getContext("2d");
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(source, 0, 0, canvas.width, canvas.height);
        pdfImages.push({
          src: canvas.toDataURL("image/jpeg", 0.88),
          ratio: canvas.width / canvas.height,
          width: 65,
          alignment: "left",
          title: "",
          description: ""
        });
      } catch {
        failed++;
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    if (revision === pdfImageRevision) {
      renderPdfImages();
      if (failed) status.textContent = t("pdfImageLoadError", { n: failed });
    }
  } finally {
    pdfImageInput.disabled = false;
  }
});

// Catálogo: los encabezados son presentación, nunca conceptos cobrables.
const LWQ_CATALOG_FIELDS = [["seccion","catalogSection","Seccion"],["notaPartida","catalogNote","Nota_Partida"],["entrega","catalogDelivery","Entrega_Estimada"],["stock","catalogStock","Stock_Disponible"],["garantia","catalogWarranty","Garantia"]];
function lwqCatalogFieldMarkup() {
  return LWQ_CATALOG_FIELDS.map(([field,label]) => `<label><span data-lwq-label="${label}">${t(label)}</span><input type="text" class="concept-input lwq-meta-${field}" maxlength="500"></label>`).join("");
}
function lwqReadCatalogFields(row) { return Object.fromEntries(LWQ_CATALOG_FIELDS.map(([field]) => [field,row.querySelector(".lwq-meta-"+field)?.value.trim() || ""])); }
function lwqExcelCatalogFields(item) { return Object.fromEntries(LWQ_CATALOG_FIELDS.map(([field,,header]) => [header,item[field] || ""])); }
function lwqReadExcelCatalogFields(item) { return Object.fromEntries(LWQ_CATALOG_FIELDS.map(([field,,header]) => [field,String(item[header] ?? "")])); }
function lwqRenderSections() {
  conceptosBody.querySelectorAll(".lwq-section-row, .lwq-note-row").forEach(row => row.remove());
  if (!isConstructionMode()) return;
  let previous = "";
  for (const row of conceptosBody.querySelectorAll("tr.lwq-item-row")) {
    const section = lwqReadCatalogFields(row).seccion;
    if (section && section !== previous) {
      const tr = document.createElement("tr"); tr.className = "lwq-section-row";
      const td = document.createElement("td"); td.colSpan = [...row.cells].filter(cell => getComputedStyle(cell).display !== "none").length; td.textContent = section;
      tr.appendChild(td); conceptosBody.insertBefore(tr,row);
    }
    const note = lwqReadCatalogFields(row).notaPartida;
    if (note) {
      const tr = document.createElement("tr"); tr.className = "lwq-note-row";
      const td = document.createElement("td"); td.colSpan = [...row.cells].filter(cell => getComputedStyle(cell).display !== "none").length; td.textContent = note;
      tr.appendChild(td); conceptosBody.insertBefore(tr,row.nextSibling);
    }
    previous = section;
  }
}
function lwqPdfTable(items, builder) {
  const discount = items.some(item => Number(item.descuento) > 0);
  const delivery = items.some(item => item.entrega);
  const stock = items.some(item => item.stock);
  const warranty = items.some(item => item.garantia);
  const cols = [[builder?t("catalogItem"):"#",12,"center"],[t("item"),67,"left"],[t("quantity"),13,"center"],[t("constructionPdfUnit"),13,"center"]];
  if (delivery) cols.push([t("catalogDelivery"),22,"center"]);
  if (stock) cols.push([t("catalogStock"),23,"center"]);
  if (warranty) cols.push([t("catalogWarranty"),19,"center"]);
  cols.push([t("unitPrice"),26,"right"]);
  if (discount) cols.push([t("discountShortPct"),14,"center"]);
  cols.push([t("amount"),28,"right"]);
  const body = []; let previous = "";
  for (const item of items) {
    if (item.seccion && item.seccion !== previous) body.push([{content:item.seccion,colSpan:cols.length,styles:{fillColor:[215,230,224],textColor:[30,60,50],fontStyle:"bold",halign:"left"}}]);
    previous = item.seccion || "";
    const row = [builder?(item.partida||item.no):item.no,item.concepto||"-",item.cantidad,item.unidad||"PZA"];
    if(delivery) row.push(item.entrega||"—"); if(stock) row.push(item.stock||"—"); if(warranty) row.push(item.garantia||"—");
    row.push(formatUnitMoney(item.precio,item.cantidad,item.descuento));
    if(discount) row.push(`${formatPercent(item.descuento)}%`);
    row.push(formatMoney(item.importe)); body.push(row);
    if(item.notaPartida) body.push([{content:item.notaPartida,colSpan:cols.length,styles:{fillColor:[245,247,249],fontStyle:"italic",halign:"left"}}]);
  }
  return {cols,body};
}
function lwqAddVisualCatalog(wb,data) {
  if (!data.conceptos.some(item => LWQ_CATALOG_FIELDS.some(([key]) => item[key]))) return;
  const en = currentLanguage === "en", disc = data.conceptos.some(item => Number(item.descuento)>0);
  const head = [en?"Item code":"Partida",t("item"),t("quantity"),t("unit"),t("catalogDelivery"),t("catalogStock"),t("catalogWarranty"),t("unitPrice"),...(disc?[t("discountShortPct")]:[]),t("amount")];
  const rows = [head], merges=[]; let previous="";
  const band = text => { const r=rows.length; rows.push([text]); merges.push({s:{r,c:0},e:{r,c:head.length-1}}); };
  for(const item of data.conceptos) {
    if(item.seccion && item.seccion!==previous) band(item.seccion);
    previous=item.seccion||"";
    rows.push([item.partida||item.no,item.concepto,item.cantidad,item.unidad,item.entrega||"",item.stock||"",item.garantia||"",item.precio,...(disc?[item.descuento]:[]),item.importe]);
    if(item.notaPartida) band(item.notaPartida);
  }
  rows.push([], [t("pdfSubtotal"),data.subtotal-data.descuentoMonto],[t("vat"),data.ivaMonto],[t("total"),data.total]);
  const sheet=XLSX.utils.aoa_to_sheet(rows); sheet["!merges"]=merges; sheet["!cols"]=[{wch:14},{wch:75},{wch:10},{wch:12},{wch:24},{wch:23},{wch:20},{wch:17},...(disc?[{wch:12}]:[]),{wch:17}];
  XLSX.utils.book_append_sheet(wb,sheet,en?"Visual catalog":"Catalogo visual");
}

function crearFila(data = {}) {
  const tr = document.createElement("tr");
  tr.classList.add("lwq-item-row");
  let rowId = String(data.rowId || `lwq-row-${nextBuilderRowId++}`);
  if ([...conceptosBody.querySelectorAll("tr.lwq-item-row")].some(row => row.dataset.rowId === rowId)) rowId = `lwq-row-${nextBuilderRowId++}`;
  const restoredId = /^lwq-row-(\d+)$/.exec(rowId);
  if (restoredId) nextBuilderRowId = Math.max(nextBuilderRowId, Number(restoredId[1]) + 1);
  tr.dataset.rowId = rowId;
  ensureBuilderAllocation(rowId);
  const stdEntry = ensureStandardResico(rowId);
  if (data.standardResicoEntry && typeof data.standardResicoEntry === "object") {
    stdEntry.selected = !!data.standardResicoEntry.selected;
    stdEntry.amount = Number(data.standardResicoEntry.amount) || 0;
    stdEntry.amountBaseMxn = data.standardResicoEntry.amountBaseMxn != null
      ? Number(data.standardResicoEntry.amountBaseMxn)
      : fxBaseDesdeVisible(stdEntry.amount);
  }
  const descuentoPreciso = Math.max(0, Math.min(100,
    Number(data.descuentoPreciso ?? data.descuento) || 0
  ));
  const descuentoVisible = formatPercent(descuentoPreciso);

  tr.innerHTML = `
    <td><button type="button" class="row-number lwq-row-move" draggable="true"></button></td>
    <td class="lwq-construction-only-cell"><input class="concept-input partida" type="text" maxlength="40" placeholder="7000"></td>
    <td>
      <textarea class="concept-input concepto" rows="4" placeholder="${t("descriptionPlaceholder")}"></textarea>
      <textarea class="concept-input concepto-larga lwq-construction-only-cell" rows="3" placeholder="${t("descriptionPlaceholder")}"></textarea>
      <details class="lwq-catalog-fields"><summary>${t("catalogDetails")}</summary>${lwqCatalogFieldMarkup()}</details>
    </td>
    <td><select class="concept-input unidad" aria-label="${t("unit")}"></select></td>
    <td>
      <input class="concept-input cantidad" type="number" min="0" step="0.01" value="${data.cantidad ?? 1}">
    </td>
    <td>
      <input class="concept-input precio" type="number" min="0" step="any" value="0">
      <small class="lwq-sale-preview lwq-standard-only-field"></small>
    </td>
    <td class="lwq-standard-only-cell lwq-supplier-cell">
      <input class="concept-input iva-mayorista" type="number" min="0" max="100" step="any" value="0" aria-label="${t("supplierVat")}">
    </td>
    <td class="lwq-standard-only-cell lwq-supplier-cell">
      <input class="concept-input ganancia-pct" type="number" min="0" step="any" value="0" aria-label="${t("profitMarkup")}">
      <small class="lwq-sale-preview lwq-profit-unit"></small>
      <small class="lwq-sale-preview lwq-profit-line"></small>
    </td>
    <td class="lwq-standard-only-cell">
      <div class="lwq-standard-resico-editor">
        <input class="lwq-standard-resico-select" type="checkbox" title="${t("standardResicoMethodHelp")}" aria-label="${t("applyResico")}" checked>
        <input class="concept-input lwq-standard-resico-importe" type="number" min="0" step="0.01" value="0.00" aria-label="${t("standardResicoColumn")}">
      </div>
    </td>
    <td>
      <input class="concept-input descuento" type="number" min="0" max="100" step="0.01" value="${descuentoVisible}">
    </td>
    <td class="importe-cell">$0.00</td>
    <td>
      <button class="btn-delete" type="button">${t("delete")}</button>
    </td>
  `;

  // El precio base MXN es independiente del valor visual y se conserva
  // completo incluso si la vista USD muestra solo ocho decimales.
  const moveButton = tr.querySelector(".lwq-row-move");
  moveButton.addEventListener("dragstart", event => {
    draggedConceptRow = tr;
    tr.classList.add("lwq-row-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", tr.dataset.rowId);
  });
  moveButton.addEventListener("dragend", () => {
    draggedConceptRow = null;
    tr.classList.remove("lwq-row-dragging");
  });
  moveButton.addEventListener("keydown", event => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const down = event.key === "ArrowDown";
    const items = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];
    moveConceptRow(tr, items[items.indexOf(tr) + (down ? 1 : -1)], down);
    moveButton.focus();
  });

  const precioInput = tr.querySelector(".precio");
  const precioMXNGuardado = Number(data.precioMXN);
  const tienePrecioGuardado = data.precioMXN !== undefined && data.precioMXN !== null &&
    Number.isFinite(precioMXNGuardado) && precioMXNGuardado >= 0;
  const precioBaseMxn = tienePrecioGuardado
    ? precioMXNGuardado
    : fxBaseDesdeVisible(data.costoUnitario ?? data.precio ?? 0);
  tr.dataset.precioBaseMxn = String(precioBaseMxn);
  precioInput.value = quoteCurrency === "USD"
    ? String(fxRound(precioBaseMxn / getFXRate(), 8))
    : String(precioBaseMxn);

  tr.querySelector(".iva-mayorista").value = String(data.ivaMayorista ?? 0);
  tr.querySelector(".ganancia-pct").value = String(data.gananciaPct ?? 0);
  tr.querySelector(".concepto").value = String(data.concepto || "");
  tr.querySelector(".concepto-larga").value = String(data.concepto || "");
  tr.querySelector(".partida").value = String(data.partida || "");
  for (const [field] of LWQ_CATALOG_FIELDS) tr.querySelector(".lwq-meta-" + field).value = String(data[field] ?? "");
  const unidadInput = tr.querySelector(".unidad");
  const unidadOriginal = String(data.unidad ?? "").trim();
  const unidad = Object.hasOwn(QUOTE_UNITS, unidadOriginal.toUpperCase())
    ? unidadOriginal.toUpperCase() : (unidadOriginal || "PZA");
  for (const [code, label] of Object.entries(QUOTE_UNITS)) {
    unidadInput.add(new Option(t(label), code));
  }
  if (!Object.hasOwn(QUOTE_UNITS, unidad)) unidadInput.add(new Option(unidad, unidad));
  unidadInput.value = unidad;
  const standardConceptInput = tr.querySelector(".concepto");
  const builderConceptInput = tr.querySelector(".concepto-larga");
  standardConceptInput.addEventListener("input", () => {
    builderConceptInput.value = standardConceptInput.value;
    renderBuilderAllocationTable();
    recalcularTodo();
  });
  builderConceptInput.addEventListener("input", () => {
    standardConceptInput.value = builderConceptInput.value;
    recalcularTodo();
  });
  builderConceptInput.addEventListener("blur", renderBuilderAllocationTable);
  const descuentoInput = tr.querySelector(".descuento");
  descuentoInput.dataset.preciseDiscount = String(descuentoPreciso);

  const stdCheck = tr.querySelector(".lwq-standard-resico-select");
  const stdAmount = tr.querySelector(".lwq-standard-resico-importe");
  stdCheck.addEventListener("change", () => {
    stdEntry.selected = stdCheck.checked;
    if (!stdEntry.selected) {stdEntry.amount = 0; stdEntry.amountBaseMxn = 0;}
    recalcularTodo();
  });
  stdAmount.addEventListener("input", () => {
    if (stdResicoMode() !== "manual") return;
    stdEntry.amount = stdAmount.value === "" ? 0 : Number(stdAmount.value);
    fxGuardarMontoManual(stdEntry);
    recalcularTodo();
  });
  stdAmount.addEventListener("blur", () => {
    if (stdResicoMode() === "manual") recalcularTodo();
  });
  const inputs = tr.querySelectorAll("input:not(.lwq-standard-resico-select):not(.lwq-standard-resico-importe)");
  inputs.forEach(input => input.addEventListener("input", () => {
    if (input === descuentoInput) delete descuentoInput.dataset.preciseDiscount;
    if (input === precioInput) fxRegistrarPrecioEditado(tr);
    if (input.classList.contains("concepto") || input.classList.contains("partida")) renderBuilderAllocationTable();
    recalcularTodo();
  }));

  tr.querySelector(".btn-delete").addEventListener("click", () => {
    tr.remove();
    delete builderAllocation[rowId];
    delete standardResicoAllocation[rowId];
    renderBuilderAllocationTable();
    recalcularTodo();
  });
  tr.querySelector(".unidad").addEventListener("change", recalcularTodo);

  conceptosBody.appendChild(tr);
  renderBuilderAllocationTable();
  recalcularTodo();
}

function recalcularTodo() {
  const financieros = calcularDatosFinancieros({ actualizarUI: true });
  lwqRenderSections();

  if (subtotalBrutoEl) subtotalBrutoEl.textContent = formatMoney(financieros.subtotalBruto);
  subtotalEl.textContent = formatMoney(financieros.subtotal);

  if (descuentoConceptosMontoEl) descuentoConceptosMontoEl.textContent = formatMoney(financieros.descuentoConceptosMonto);
  if (descuentoConceptosPorcentajeEl) {
    descuentoConceptosPorcentajeEl.textContent = t("approxItemDiscount", {
      percent: formatPercent(financieros.descuentoConceptosPorcentaje)
    });
  }

  if (descuentoTotalMontoEl) descuentoTotalMontoEl.textContent = formatMoney(financieros.descuentoTotalMonto);
  if (descuentoTotalPorcentajeEl) {
    descuentoTotalPorcentajeEl.textContent = t("approxGlobalDiscount", {
      percent: formatPercent(financieros.descuentoTotalPorcentaje)
    });
  }

  descuentoMontoEl.textContent = formatMoney(financieros.descuentoMonto);
  ivaMontoEl.textContent = formatMoney(financieros.ivaMonto);
  totalEl.textContent = formatMoney(financieros.total);
  anticipoMontoEl.textContent = formatMoney(financieros.anticipoMonto);

  if (isrResicoMontoEl) isrResicoMontoEl.textContent = formatMoney(financieros.isrResicoMonto);
  if (netoResicoEl) netoResicoEl.textContent = formatMoney(financieros.netoEstimadoResico);

  // En modo estándar el importe visible coincide con el precio integrado al exportar.
  if (!isConstructionMode()) {
    [...conceptosBody.querySelectorAll("tr.lwq-item-row")].forEach((row, index) => {
      const cell = row.querySelector(".importe-cell");
      if (cell) cell.textContent = formatMoney(financieros.conceptos[index]?.importe || 0);
      const item = financieros.conceptosBase[index];
      const info = leerPrecioMayorista(row, item?.costoUnitario || 0);
      const preview = row.querySelector(".lwq-sale-preview");
      const iva = row.querySelector(".iva-mayorista");
      const ganancia = row.querySelector(".ganancia-pct");
      if (preview) {
        preview.textContent = info.valido ? t("salesUnitPreview", {amount: formatUnitMoney(item?.precio || 0, item?.cantidad, item?.descuento)}) : t("supplierPricingInvalid", {rows: index + 1});
        preview.classList.toggle("lwq-supplier-error", !info.valido);
      }
      const profit = obtenerGananciaPorConcepto(item);
      const unitPreview = row.querySelector(".lwq-profit-unit");
      const linePreview = row.querySelector(".lwq-profit-line");
      if (unitPreview) unitPreview.textContent = info.valido ? t("profitUnitPreview", {amount: formatMoney(profit.unit)}) : "—";
      if (linePreview) linePreview.textContent = info.valido ? t("profitLinePreview", {amount: formatMoney(profit.line)}) : "—";
      for (const [field, key] of [[iva, "supplierVat"], [ganancia, "profitMarkup"]]) {
        field?.setAttribute("aria-label", t(key));
        field?.setAttribute("aria-invalid", String(!field.validity.valid));
      }
    });
  }

  const gananciaTotalEl = document.getElementById("gananciaTotalMonto");
  if (gananciaTotalEl) gananciaTotalEl.textContent = formatMoney(obtenerGananciaTotal(financieros.conceptosBase, isConstructionMode()));
  resConceptos.textContent = financieros.conceptosBase.length;
  resSubtotal.textContent = formatMoney(financieros.subtotal);
  if (resDescuentoConceptos) resDescuentoConceptos.textContent = formatMoney(financieros.descuentoConceptosMonto);
  resIVA.textContent = formatMoney(financieros.ivaMonto);
  resTotal.textContent = formatMoney(financieros.total);
  updateBuilderFinancialUI(financieros);
  updateStandardResicoUI(financieros);
}

const PROFESSIONAL_PREFILL_STORAGE_KEY = "linkwich_professional_quote_prefill_v1";
let lastProfessionalPrefillId = "";

function aplicarPrellenadoCotizadorProfesional(payload) {
  if (!payload || typeof payload !== "object") return false;

  const payloadId = String(payload.id || "");
  if (payloadId && payloadId === lastProfessionalPrefillId) return false;

  const conceptos = Array.isArray(payload.conceptos)
    ? payload.conceptos.filter(item => item && typeof item === "object")
    : [];
  const monedaOrigenPrefill = payload.moneda === "USD" ? "USD" : "MXN";
  if (monedaOrigenPrefill !== quoteCurrency && !getFXRate()) {
    alert(t("fxMissing"));
    return false;
  }

  if (!conceptos.length) return false;

  if (payload.tipoServicio) {
    document.getElementById("tipoServicio").value = normalizeServiceType(payload.tipoServicio);
  }

  const proyectoEl = document.getElementById("proyecto");
  if (proyectoEl && !String(proyectoEl.value || "").trim() && payload.proyecto) {
    proyectoEl.value = payload.proyecto;
  }

  const ivaEl = document.getElementById("iva");
  if (ivaEl && Number.isFinite(Number(payload.iva))) {
    ivaEl.value = Math.max(0, Number(payload.iva));
  }

  const notasEl = document.getElementById("notas");
  if (notasEl && payload.notas) {
    const notaNueva = String(payload.notas).trim();
    const notasActuales = String(notasEl.value || "").trim();
    if (notaNueva && !notasActuales.includes(notaNueva)) {
      notasEl.value = notasActuales ? `${notasActuales}\n\n${notaNueva}` : notaNueva;
    }
  }

  const filasActuales = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];
  const puedeSustituirFilaInicial = filasActuales.length === 1 && (() => {
    const fila = filasActuales[0];
    const concepto = String(fila.querySelector(".concepto")?.value || "").trim();
    const cantidad = Number(fila.querySelector(".cantidad")?.value || 0);
    const precio = Number(fila.querySelector(".precio")?.value || 0);
    const descuento = Number(fila.querySelector(".descuento")?.value || 0);
    return precio === 0 && descuento === 0 && cantidad === 1 &&
      (!concepto || concepto === t("defaultProfessionalService") || concepto === I18N.es.defaultProfessionalService || concepto === I18N.en.defaultProfessionalService);
  })();

  if (puedeSustituirFilaInicial) conceptosBody.innerHTML = "";

  conceptos.forEach(item => crearFila({
    concepto: String(item.concepto || ""),
    unidad: item.unidad,
    cantidad: Number.isFinite(Number(item.cantidad)) ? Number(item.cantidad) : 1,
    precio: Number.isFinite(Number(item.precio))
      ? fxRound(fxConvertNumber(Number(item.precio), monedaOrigenPrefill, quoteCurrency), 8) : 0,
    precioMXN: Number.isFinite(Number(item.precio))
      ? fxBaseDesdeVisible(Number(item.precio), monedaOrigenPrefill, getFXRate()) : 0,
    descuento: Number.isFinite(Number(item.descuento)) ? Number(item.descuento) : 0,
    descuentoPreciso: Number.isFinite(Number(item.descuentoPreciso))
      ? Number(item.descuentoPreciso)
      : (Number.isFinite(Number(item.descuento)) ? Number(item.descuento) : 0)
  }));

  lastProfessionalPrefillId = payloadId;
  try { localStorage.removeItem(PROFESSIONAL_PREFILL_STORAGE_KEY); } catch (error) {}

  recalcularTodo();
  document.getElementById("tablaConceptos")?.scrollIntoView({ behavior: "smooth", block: "center" });
  return true;
}

function consumirPrellenadoPendiente() {
  try {
    const raw = localStorage.getItem(PROFESSIONAL_PREFILL_STORAGE_KEY);
    if (!raw) return false;
    return aplicarPrellenadoCotizadorProfesional(JSON.parse(raw));
  } catch (error) {
    console.warn("No se pudo cargar la base del cotizador rápido.", error);
    return false;
  }
}

window.addEventListener("message", event => {
  if (event.source !== window.parent) return;
  if (window.location.origin !== "null" && event.origin !== window.location.origin) return;
  if (!event.data || event.data.type !== "LINKWICH_PRO_QUOTE_PREFILL") return;
  aplicarPrellenadoCotizadorProfesional(event.data.payload);
});

function obtenerDatosFormulario() {
  const financieros = calcularDatosFinancieros({ actualizarUI: false });
  registrarFolioExistente(document.getElementById("folio").value);

  return {
    mostrarAnticipoPDF: document.getElementById("mostrarAnticipoPDF")?.checked !== false,
    gananciaTotal: obtenerGananciaTotal(financieros.conceptosBase, isConstructionMode()),
    ...getBuilderFormInfo(),
    pdfImageColumns: pdfImageLayout?.value === "2" ? 2 : 1,
    pdfImages: pdfImages.map(image => ({ ...image })),
    resicoDistribucionEstandar: stdResicoMode(),
    standardResicoAllocation: JSON.parse(JSON.stringify(standardResicoAllocation)),
    empresa: document.getElementById("empresa").value,
    correoEmpresa: document.getElementById("correoEmpresa").value,
    telefonoEmpresa: document.getElementById("telefonoEmpresa").value,
    sitioEmpresa: document.getElementById("sitioEmpresa").value,
    ciudadEmpresa: document.getElementById("ciudadEmpresa").value,
    moneda: quoteCurrency,
    tipoCambioMXN: getFXRate(),
    tipoCambioFuente: fxDetails.source,
    tipoCambioFecha: fxDetails.date,
    tipoCambioEstado: fxDetails.status,

    folio: document.getElementById("folio").value,
    fecha: document.getElementById("fecha").value,
    fechaVisual: formatearFechaVisual(document.getElementById("fecha").value),
    fechaExpiracion: calcularFechaExpiracion(
      document.getElementById("fecha").value,
      document.getElementById("vigencia").value
    ),
    vigencia: document.getElementById("vigencia").value,
    idioma: currentLanguage,
    tipoServicio: document.getElementById("tipoServicio").value,
    tipoServicioLabel: getServiceTypeLabel(document.getElementById("tipoServicio").value),

    cliente: document.getElementById("cliente").value,
    contacto: document.getElementById("contacto").value,
    correoCliente: document.getElementById("correoCliente").value,
    telefonoCliente: document.getElementById("telefonoCliente").value,
    proyecto: document.getElementById("proyecto").value,
    ubicacionProyecto: document.getElementById("ubicacionProyecto").value,

    iva: financieros.iva,
    descuentoGeneral: financieros.descuentoGeneral,
    anticipo: financieros.anticipo,
    isrResico: financieros.isrResico,
    resicoTabla: financieros.resicoTabla,
    resicoTasa: financieros.resicoTasa,
    resicoModoTasa: getResicoModoTasa(),
    resicoTasaManual: resicoTasaManualCapturada,
    resicoTasaAutomatica: financieros.resicoTasaAutomatica,
    resicoEtiqueta: financieros.resicoEtiqueta,
    resicoExcedeLimite: financieros.resicoExcedeLimite,
    resicoConceptoIndex: financieros.resicoConceptoIndex,
    standardResicoDesglose: financieros.standardResico?.allocations || [],
    builderTotalIndirectos: financieros.builderTotalIndirectos,
    builderBreakdown: financieros.builderBreakdown,
    builderIssues: financieros.builderIssues,

    formaPago: document.getElementById("formaPago")
      ? document.getElementById("formaPago").value
      : t("defaultPaymentTerms"),

    metodoPagoClave: financieros.metodoPagoClave,
    metodoPagoDescripcion: financieros.metodoPagoDescripcion,
    metodoPago: financieros.metodoPago,
    anticipoLabel: financieros.anticipoLabel,
    saldoPendiente: financieros.saldoPendiente,

    notas: document.getElementById("notas").value,
    notasComercialesConfig: getCommercialNotesBuilderState(),
    terminos: document.getElementById("terminos").value,
    monedaDescripcion: getCurrencyLabel(),

    conceptosBase: financieros.conceptosBase.map((item, i) => ({
      ...item,
      precioMXN: fxPrecioBase(conceptosBody.querySelectorAll("tr.lwq-item-row")[i])
    })),
    conceptos: financieros.conceptos,
    subtotalBrutoBase: financieros.subtotalBrutoBase,
    descuentoConceptosBase: financieros.descuentoConceptosBase,
    descuentoConceptosPorcentajeBase: financieros.descuentoConceptosPorcentajeBase,
    subtotalBase: financieros.subtotalBase,
    descuentoMontoBase: financieros.descuentoMontoBase,
    subtotalConDescuentoBase: financieros.subtotalConDescuentoBase,
    descuentoTotalBase: financieros.descuentoTotalBase,
    descuentoTotalPorcentajeBase: financieros.descuentoTotalPorcentajeBase,
    cargoResicoAntesDescuentoGeneral: financieros.cargoResicoAntesDescuentoGeneral,
    subtotalBruto: financieros.subtotalBruto,
    descuentoConceptosMonto: financieros.descuentoConceptosMonto,
    descuentoConceptosPorcentaje: financieros.descuentoConceptosPorcentaje,
    subtotal: financieros.subtotal,
    descuentoMonto: financieros.descuentoMonto,
    descuentoTotalMonto: financieros.descuentoTotalMonto,
    descuentoTotalPorcentaje: financieros.descuentoTotalPorcentaje,
    ivaMonto: financieros.ivaMonto,
    isrResicoMonto: financieros.isrResicoMonto,
    total: financieros.total,
    netoEstimadoResico: financieros.netoEstimadoResico,
    anticipoMonto: financieros.anticipoMonto
  };
}

function limpiarFormulario() {
  restorePdfImages();
  const currentMode = isConstructionMode() ? "constructora" : "normal";
  const ids = [
    "cliente", "contacto", "correoCliente", "telefonoCliente",
    "proyecto", "ubicacionProyecto", "notas"
  ];

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  aplicarDatosEmpresaPorDefecto({ overwrite: true });
  fijarMonedaDeDatos(DEFAULT_MONEDA);

  if (document.getElementById("formaPago")) {
    document.getElementById("formaPago").value = t("defaultPaymentTerms");
  }

  document.getElementById("terminos").value = t("defaultTerms");
  document.getElementById("vigencia").value = 15;
  document.getElementById("tipoServicio").value = "Monitoreo de red";
  document.getElementById("iva").value = 16;
  document.getElementById("descuentoGeneral").value = 0;

  if (document.getElementById("resicoTabla")) document.getElementById("resicoTabla").value = "mensual";
  if (document.getElementById("resicoModoTasa")) document.getElementById("resicoModoTasa").value = "automatico";
  resicoTasaManualCapturada = null;
  if (document.getElementById("isrResico")) document.getElementById("isrResico").value = 0;

  document.getElementById("anticipo").value = DEFAULT_ANTICIPO;
  document.getElementById("mostrarAnticipoPDF").checked = true;
  document.getElementById("fecha").valueAsDate = new Date();
  setCommercialNotesBuilderState();

  generarNuevoFolio();
  conceptosBody.innerHTML = "";
  Object.keys(standardResicoAllocation).forEach(k => delete standardResicoAllocation[k]);
  document.getElementById("resicoDistribucionEstandar").value = "unico";
  standardManualInitialized = false;
  lastStandardResicoAuto = null;
  restoreBuilderForm({ modoCotizador: currentMode });
  fxActualizarBolsaBaseDesdeInput();
  crearFila({ concepto: t("defaultProfessionalService"), cantidad: 1, precio: 0, descuento: 0 });
}

function guardarBorrador() {
  const data = obtenerDatosFormulario();

  const borrador = {
    ...data,
    idioma: currentLanguage,
    conceptosBase: data.conceptosBase.map(item => ({...item, precio: item.costoUnitario ?? item.precio})),
    conceptos: data.conceptosBase.map(item => ({...item, precio: item.costoUnitario ?? item.precio}))
  };

  try {
    localStorage.setItem(getBuilderDraftKey(), JSON.stringify(borrador));
  } catch (error) {
    console.error(error);
    alert(t("draftStorageError"));
    return;
  }
  alert(t("draftSaved"));
}

function cargarBorrador() {
  const raw = localStorage.getItem(getBuilderDraftKey());
  if (!raw) {
    alert(t("noDraft"));
    return;
  }

  restaurarDatosCotizacion(JSON.parse(raw));
  alert(t("draftLoaded"));
}

function restaurarDatosCotizacion(data, exact = false) {
  restorePdfImages(data.pdfImages, data.pdfImageColumns);
  if (exact) conceptosBody.innerHTML = "";
  Object.keys(standardResicoAllocation).forEach(k => delete standardResicoAllocation[k]);
  Object.entries(data.standardResicoAllocation || {}).forEach(([key,value]) => {
    standardResicoAllocation[key] = {
      selected: !!value.selected,
      amount: Number(value.amount) || 0,
      amountBaseMxn: value.amountBaseMxn == null ? null : Number(value.amountBaseMxn)
    };
  });
  document.getElementById("resicoDistribucionEstandar").value = STD_RESICO_MODES.includes(data.resicoDistribucionEstandar) ? data.resicoDistribucionEstandar : "unico";
  standardManualInitialized = document.getElementById("resicoDistribucionEstandar").value === "manual";
  lastStandardResicoAuto = null;
  restoreBuilderForm(data);
  if (data.idioma === "en" || data.idioma === "es") {
    applyLanguage(data.idioma, { translateDefaults: false, recalculate: false });
  }

  document.getElementById("empresa").value = exact ? (data.empresa ?? DEFAULT_EMPRESA) : (data.empresa || DEFAULT_EMPRESA);
  document.getElementById("correoEmpresa").value = exact ? (data.correoEmpresa ?? DEFAULT_CORREO_EMPRESA) : (data.correoEmpresa || DEFAULT_CORREO_EMPRESA);
  document.getElementById("telefonoEmpresa").value = exact ? (data.telefonoEmpresa ?? DEFAULT_TELEFONO_EMPRESA) : (data.telefonoEmpresa || DEFAULT_TELEFONO_EMPRESA);
  document.getElementById("sitioEmpresa").value = exact ? (data.sitioEmpresa ?? DEFAULT_SITIO_EMPRESA) : (data.sitioEmpresa || DEFAULT_SITIO_EMPRESA);
  document.getElementById("ciudadEmpresa").value = exact ? (data.ciudadEmpresa ?? DEFAULT_CIUDAD_EMPRESA) : (data.ciudadEmpresa || DEFAULT_CIUDAD_EMPRESA);
  fijarMonedaDeDatos(data.moneda || DEFAULT_MONEDA);
  if (exact && !fxRateValida(data.tipoCambioMXN)) {
    ++fxFetchSequence;
    document.getElementById("tipoCambioMXN").value = "";
    fxAppliedRateUSD = null;
    fxDetails = {source: "", date: "", status: "idle", edited: false};
    renderFXStatus();
  }
  if (data.tipoCambioMXN && Number(data.tipoCambioMXN) > 0 && Number(data.tipoCambioMXN) < 1000) {
    ++fxFetchSequence; // conservar la tasa guardada frente a consultas pendientes
    setFXReference(data.tipoCambioMXN, {
      source: data.tipoCambioFuente || "Borrador",
      date: data.tipoCambioFecha || "",
      status: exact ? (data.tipoCambioEstado || "cache") : (data.tipoCambioFuente === "Manual" ? "manual" : "cache"),
      edited: true
    }, {reprice:false});
  }

  // El respaldo V5 conserva el valor exacto MXN. Los borradores V4
  // siguen siendo compatibles: se toma la tasa que quedó guardada entonces.
  const indirectoCampo = document.getElementById("indirectoBase");
  indirectoCampo.dataset.fxBaseMxn = String(data.indirectoBaseMXN != null
    ? Number(data.indirectoBaseMXN)
    : fxBaseDesdeVisible(data.indirectoBase ?? 0));
  Object.values(standardResicoAllocation).forEach(entry => {
    if (entry.amountBaseMxn == null || !Number.isFinite(Number(entry.amountBaseMxn))) {
      entry.amountBaseMxn = fxBaseDesdeVisible(entry.amount);
    }
  });

  document.getElementById("folio").value = data.folio || "";
  registrarFolioExistente(data.folio);
  document.getElementById("fecha").value = data.fecha || "";
  document.getElementById("vigencia").value = data.vigencia || 15;
  document.getElementById("tipoServicio").value = normalizeServiceType(data.tipoServicio || "Monitoreo de red");

  document.getElementById("cliente").value = data.cliente || "";
  document.getElementById("contacto").value = data.contacto || "";
  document.getElementById("correoCliente").value = data.correoCliente || "";
  document.getElementById("telefonoCliente").value = data.telefonoCliente || "";
  document.getElementById("proyecto").value = data.proyecto || "";
  document.getElementById("ubicacionProyecto").value = data.ubicacionProyecto || "";

  document.getElementById("iva").value = data.iva ?? 16;
  document.getElementById("descuentoGeneral").value = data.descuentoGeneral ?? 0;

  if (document.getElementById("resicoTabla")) document.getElementById("resicoTabla").value = data.resicoTabla || "mensual";
  if (document.getElementById("resicoModoTasa")) document.getElementById("resicoModoTasa").value = data.resicoModoTasa === "manual" ? "manual" : "automatico";
  resicoTasaManualCapturada = data.resicoTasaManual == null ? null : String(data.resicoTasaManual);
  if (document.getElementById("isrResico")) document.getElementById("isrResico").value = data.isrResico ?? 0;

  document.getElementById("anticipo").value = data.anticipo ?? DEFAULT_ANTICIPO;
  document.getElementById("mostrarAnticipoPDF").checked = data.mostrarAnticipoPDF !== false;
  if (document.getElementById("formaPago")) {
    document.getElementById("formaPago").value = exact ? (data.formaPago ?? t("defaultPaymentTerms")) : (data.formaPago || t("defaultPaymentTerms"));
  }

  document.getElementById("notas").value = data.notas || "";
  setCommercialNotesBuilderState(data.notasComercialesConfig || {});
  if (exact && data.notasComercialesConfig?.preview === "" && commercialNotesElements.preview) commercialNotesElements.preview.value = "";
  if (exact && ["current", "es", "en", "both"].includes(data.idiomaPDF)) {
    const selector = document.getElementById("idiomaPDF");
    if (selector) selector.value = data.idiomaPDF;
  }
  document.getElementById("terminos").value = exact ? (data.terminos ?? t("defaultTerms")) : (data.terminos || t("defaultTerms"));

  conceptosBody.innerHTML = "";
  const conceptosBorrador = data.conceptosBase || data.conceptos || [];
  conceptosBorrador.forEach(item => crearFila(item));

  if (!conceptosBorrador.length && !exact) crearFila();

  // Restituir las asignaciones después de reconstruir las filas del borrador.
  renderBuilderAllocationTable();
  const resicoSelect = document.getElementById("resicoConceptoIndex");
  if (resicoSelect && data.resicoConceptoIndex !== undefined && data.resicoConceptoIndex !== null) {
    resicoSelect.value = String(data.resicoConceptoIndex);
  }

  recalcularTodo();
}

function loadImageAsDataURL(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;

      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      resolve({
        dataUrl: canvas.toDataURL("image/png"),
        width: canvas.width,
        height: canvas.height
      });
    };

    img.onerror = function () {
      reject(new Error(t("logoLoadError", { src })));
    };

    img.src = src;
  });
}

/*
  FUNCIÓN SEGURA:
  - Si el campo ya tiene información, NO lo sobrescribe.
  - Esto evita que al importar Excel se borre lo que ya llenaste manualmente.
  - Si algún día quieres forzar sobrescritura, puedes usar:
    setFieldIfExists("cliente", valor, { overwrite: true });
*/
function setFieldIfExists(id, value, options = {}) {
  const el = document.getElementById(id);
  if (!el || value === undefined || value === null) return;

  const overwrite = options.overwrite === true;
  const currentValue = String(el.value || "").trim();
  const newValue = String(value || "").trim();

  if (!newValue) return;

  if (!overwrite && currentValue) return;

  el.value = value;
}

/*
  IMPORTACIÓN NO DESTRUCTIVA:
  - No borra campos llenados manualmente.
  - Solo llena campos vacíos.
  - No borra conceptos actuales.
  - Agrega conceptos del Excel debajo de los existentes.
*/
// Excel editable V1. Las hojas comerciales conservan sus columnas originales;
// solo los archivos marcados como internos contienen datos privados y restaurables.
const LWQ_EXCEL_BACKUP_SHEET = "LWQ Datos editables";
const LWQ_EXCEL_BACKUP_VERSION = "LWQ_QUOTE_V1";
const LWQ_EXCEL_IMAGE_FIELD = "pdfImageSettings";
const LWQ_EXCEL_FIELDS = [
  "modoCotizador", "catalogoReferencia", "indirectoBase", "indirectoBaseMXN", "indirectoPorcentaje",
  "metodoResicoDistribucion", "metodoIndirectosDistribucion", "resicoDistribucionEstandar", "resicoConceptoIndex",
  "empresa", "correoEmpresa", "telefonoEmpresa", "sitioEmpresa", "ciudadEmpresa", "moneda", "tipoCambioMXN",
  "tipoCambioFuente", "tipoCambioFecha", "tipoCambioEstado", "folio", "fecha", "vigencia", "idioma", "tipoServicio",
  "cliente", "contacto", "correoCliente", "telefonoCliente", "proyecto", "ubicacionProyecto", "iva", "descuentoGeneral",
  "anticipo", "mostrarAnticipoPDF", "isrResico", "resicoTabla", "resicoModoTasa", "resicoTasaManual", "formaPago", "notas", "notasComercialesConfig", "terminos", "idiomaPDF"
];
// Columnas internas estables en ambos idiomas para garantizar compatibilidad.
function agregarColumnasExcelEditable(items, data) {
  const isBuilder = data.modoCotizador === "constructora";
  return items.map((item, i) => {
    const base = data.conceptosBase[i];
    const std = data.standardResicoAllocation[base.rowId] || {};
    const builder = data.builderAllocation[base.rowId] || {};
    const asignado = isBuilder ? (data.builderBreakdown[base.rowId]?.resico || 0)
      : (data.standardResicoDesglose.find(x => x.index === i)?.amount || 0);
    const selected = isBuilder ? !!builder.resico : data.resicoDistribucionEstandar === "unico"
      ? i === data.resicoConceptoIndex : !!std.selected;
    return {...item,
      Partida: base.partida,
      Costo_Unitario_Sin_IVA: base.costoUnitario,
      IVA_Mayorista_Porcentaje: base.ivaMayorista,
      Ganancia_Porcentaje: base.gananciaPct,
      Ganancia_Unitaria: obtenerGananciaPorConcepto(base, isBuilder).unit,
      Ganancia_Concepto: obtenerGananciaPorConcepto(base, isBuilder).line,
      Venta_Base: base.precio,
      Costo_Base_MXN: base.precioMXN,
      RESICO_Seleccionado: selected ? "SI" : "NO",
      RESICO_Asignado: asignado,
      RESICO_Seleccion_Previa: std.selected ? "SI" : "NO",
      RESICO_Manual: std.amount ?? 0,
      RESICO_Manual_Base_MXN: std.amountBaseMxn ?? "",
      Constructor_RESICO: builder.resico ? "SI" : "NO",
      Constructor_RESICO_Porcentaje: builder.resicoPct ?? 0,
      Constructor_Indirectos: builder.indirectos ? "SI" : "NO",
      Constructor_Indirectos_Porcentaje: builder.indirectosPct ?? 0,
      Indirectos_Asignados: data.builderBreakdown?.[base.rowId]?.indirectos || 0,
      ID_Fila: base.rowId
    };
  });
}
function agregarDatosExcelEditable(wb, data) {
  const rows = [[LWQ_EXCEL_BACKUP_VERSION, "INTERNO / INTERNAL — NO COMPARTIR / DO NOT SHARE"], ["Campo / Field", "Parte / Part", "Valor JSON / JSON value"]];
  const fields = LWQ_EXCEL_FIELDS.map(key => [
    key, key === "idiomaPDF" ? document.getElementById("idiomaPDF")?.value : data[key]
  ]);
  fields.push([LWQ_EXCEL_IMAGE_FIELD, { columns: data.pdfImageColumns, images: data.pdfImages }]);
  for (const [key, value] of fields) {
    // Excel limita la longitud de cada celda. Un carácter Unicode puede ocupar dos unidades UTF-16.
    const raw = JSON.stringify(value ?? null).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, character =>
      character.split("").map(unit => "\\u" + unit.charCodeAt(0).toString(16)).join("")
    );
    for (let offset = 0; offset < raw.length; offset += 30000) {
      rows.push([key, offset / 30000, raw.slice(offset, offset + 30000)]);
    }
  }
  const sheet = XLSX.utils.aoa_to_sheet(rows);
  sheet["!cols"] = [{wch:38},{wch:15},{wch:85}];
  XLSX.utils.book_append_sheet(wb, sheet, LWQ_EXCEL_BACKUP_SHEET);
}
function leerExcelEditable(workbook, metadata, itemsSheet) {
  const rows = XLSX.utils.sheet_to_json(metadata, {header:1, defval:""});
  if (rows[0]?.[0] !== LWQ_EXCEL_BACKUP_VERSION || !itemsSheet) throw new Error("Formato de respaldo LWQ inválido.");
  const parts = Object.create(null);
  for (const [key, index, value] of rows.slice(2)) {
    if (key !== LWQ_EXCEL_IMAGE_FIELD && !LWQ_EXCEL_FIELDS.includes(key)) continue;
    if (!Number.isInteger(Number(index)) || Number(index)<0 || Number(index)>10000) throw new Error("Parte de respaldo inválida.");
    (parts[key] ||= [])[Number(index)] = String(value);
  }
  const data = {};
  // Los respaldos anteriores usan la misma versión y pueden omitir las imágenes.
  const fields = parts[LWQ_EXCEL_IMAGE_FIELD]
    ? [...LWQ_EXCEL_FIELDS, LWQ_EXCEL_IMAGE_FIELD]
    : LWQ_EXCEL_FIELDS;
  for (const key of fields) {
    // El campo es opcional en respaldos creados antes de esta actualización.
    if (key === "mostrarAnticipoPDF" && !parts[key]) { data[key] = true; continue; }
    if (!parts[key] || parts[key].filter(x => x !== undefined).length !== parts[key].length) throw new Error(`Falta campo ${key}.`);
    data[key] = JSON.parse(parts[key].join(""));
  }
  if (parts[LWQ_EXCEL_IMAGE_FIELD]) {
    const settings = data[LWQ_EXCEL_IMAGE_FIELD];
    if (!settings || ![1, 2].includes(settings.columns) || !Array.isArray(settings.images)
      || !settings.images.every(isValidPdfImage)) {
      throw new Error("Datos de imágenes del PDF inválidos.");
    }
    data.pdfImages = settings.images;
    data.pdfImageColumns = settings.columns;
  }
  if (!["normal","constructora"].includes(data.modoCotizador) || !["MXN","USD"].includes(data.moneda) ||
      (data.moneda === "USD" && !fxRateValida(data.tipoCambioMXN))) throw new Error("Moneda o modalidad inválida.");
  const numeric = (v, name, fallback, max=Infinity) => {
    const n = v === "" || v == null ? fallback : Number(v);
    if (!Number.isFinite(n) || n<0 || n>max) throw new Error(`Valor inválido: ${name}`);
    return n;
  };
  const flag = v => [true,1,"1","SI","SÍ","YES","TRUE"].includes(typeof v === "string" ? v.trim().toUpperCase() : v);
  const near = (a,b) => Math.abs(a-b) <= Math.max(1e-12,Math.abs(b)*1e-14);
  const rate = data.moneda === "USD" ? Number(data.tipoCambioMXN) : 1;
  const items = XLSX.utils.sheet_to_json(itemsSheet,{defval:""});
  data.standardResicoAllocation = Object.create(null);
  data.builderAllocation = Object.create(null);
  data.conceptosBase = [];
  let selectedIndex = -1;
  for (const item of items) {
    if (!Object.prototype.hasOwnProperty.call(item,"Costo_Unitario_Sin_IVA")) throw new Error("Falta la columna de costo original.");
    const concepto = String(item.Concepto ?? item.Item ?? "").trim();
    const costo = numeric(item.Costo_Unitario_Sin_IVA,"Costo unitario",0);
    if (!concepto && !costo && !item.ID_Fila) continue;
    const i = data.conceptosBase.length;
    const rowId = `lwq-row-${i+1}`;
    const savedBase = numeric(item.Costo_Base_MXN,"Costo MXN",costo*rate);
    const expected = data.moneda === "USD" ? fxRound(savedBase/rate,8) : savedBase;
    // Si se editó el costo visible en Excel, se actualiza la base MXN;
    // si no, conservar la base original sin acumular redondeos.
    const precioMXN = near(costo,expected) ? savedBase : costo*rate;
    const selected = flag(item.RESICO_Seleccionado);
    if (selected && selectedIndex < 0) selectedIndex=i;
    const previous = flag(item.RESICO_Seleccion_Previa);
    const manual = numeric(item.RESICO_Manual,"RESICO manual",0);
    const assigned = numeric(item.RESICO_Asignado,"RESICO asignado",0);
    const activeManual = data.modoCotizador === "normal" && data.resicoDistribucionEstandar === "manual";
    const amount = activeManual && selected ? assigned : manual;
    const savedManualBase = numeric(item.RESICO_Manual_Base_MXN,"RESICO base MXN",manual*rate);
    data.standardResicoAllocation[rowId] = {
      selected: data.modoCotizador === "constructora" || data.resicoDistribucionEstandar === "unico" ? previous : selected,
      amount, amountBaseMxn: near(amount,manual) ? savedManualBase : amount*rate
    };
    data.builderAllocation[rowId] = {
      resico: data.modoCotizador === "constructora" ? selected : flag(item.Constructor_RESICO),
      indirectos: flag(item.Constructor_Indirectos),
      resicoPct: numeric(item.Constructor_RESICO_Porcentaje,"% RESICO",0,100),
      indirectosPct: numeric(item.Constructor_Indirectos_Porcentaje,"% indirectos",0,100)
    };
    data.conceptosBase.push({...lwqReadExcelCatalogFields(item),rowId, concepto, cantidad:numeric(item.Cantidad ?? item.Quantity,"Cantidad",1),
      costoUnitario:costo, precio:costo, precioMXN,
      ivaMayorista:numeric(item.IVA_Mayorista_Porcentaje,"IVA mayorista",0,100),
      gananciaPct:numeric(item.Ganancia_Porcentaje,"Ganancia",0),
      descuento:numeric(item.Descuento_Porcentaje ?? item.Discount_Percentage ?? item["Discount (%)"],"Descuento",0,100),
      partida:String(item.Partida ?? item["Item code"] ?? ""), unidad:String(item.Unidad ?? item.Unit ?? "PZA")
    });
  }
  if (data.modoCotizador === "normal" && data.resicoDistribucionEstandar === "unico" && selectedIndex>=0) data.resicoConceptoIndex=selectedIndex;
  return data;
}

function importarDesdeWorkbook(workbook) {
  const findSheet = names => {
    const target = workbook.SheetNames.find(sheetName =>
      names.some(name => sheetName.trim().toLowerCase() === name.toLowerCase())
    );
    return target ? workbook.Sheets[target] : null;
  };

  const normalizeKey = value => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase();

  const resumenSheet = findSheet(["Resumen", "Summary"]);
  const conceptosSheet = findSheet(["Conceptos", "Items"]);

  const metadata = findSheet([LWQ_EXCEL_BACKUP_SHEET]);
  if (metadata) {
    // Validar el archivo completo antes de cambiar la cotización abierta.
    const data = leerExcelEditable(workbook, metadata, conceptosSheet);
    const msg = currentLanguage === "en"
      ? "This editable Excel restores the entire quote (including internal costs). Replace the current quote? Cancel leaves it unchanged."
      : "Este Excel editable restaura la cotización completa, incluidos los costos internos. ¿Reemplazar la cotización actual? Cancelar conserva todo lo que tienes abierto.";
    if (!confirm(msg)) return;
    restaurarDatosCotizacion(data, true);
    alert(currentLanguage === "en" ? "Editable quote restored successfully." : "Cotización editable restaurada correctamente.");
    return;
  }

  if (!resumenSheet && !conceptosSheet) {
    alert(t("importMissingSheets"));
    return;
  }

  if (resumenSheet) {
    const resumenRows = XLSX.utils.sheet_to_json(resumenSheet, { header: 1, defval: "" });
    const mapa = {};

    resumenRows.forEach(row => {
      const key = normalizeKey(row[0]);
      if (key) mapa[key] = row[1];
    });

    const getValue = (...keys) => {
      for (const key of keys) {
        const normalized = normalizeKey(key);
        if (Object.prototype.hasOwnProperty.call(mapa, normalized)) return mapa[normalized];
      }
      return undefined;
    };

    // Tipo de cambio y moneda del propio Excel (para no mezclar importes).
    const monedaExcel = getValue("MONEDA", "CURRENCY");
    const tasaExcel = getValue("TIPO CAMBIO (MXN POR USD)", "EXCHANGE RATE (MXN PER USD)");
    const fechaExcel = getValue("FECHA TIPO CAMBIO", "EXCHANGE RATE DATE");
    const fuenteExcel = getValue("ORIGEN TIPO CAMBIO", "EXCHANGE RATE SOURCE");
    if (tasaExcel !== undefined && tasaExcel !== "" && Number(tasaExcel) > 0 && Number(tasaExcel) < 1000) {
      ++fxFetchSequence; // la tasa declarada en el Excel es la que corresponde al documento
      setFXReference(tasaExcel, {source: String(fuenteExcel || "Excel"), date: String(fechaExcel || ""), status:"cache", edited:true});
    }
    if (["MXN","USD"].includes(monedaExcel) && monedaExcel !== quoteCurrency) {
      if (!convertirCotizacionA(monedaExcel)) return;
    }

    setFieldIfExists("empresa", getValue("EMPRESA", "COMPANY"));
    setFieldIfExists("correoEmpresa", getValue("CORREO EMPRESA", "COMPANY EMAIL"));
    setFieldIfExists("telefonoEmpresa", getValue("TELÉFONO EMPRESA", "COMPANY PHONE"));
    setFieldIfExists("sitioEmpresa", getValue("SITIO WEB", "WEBSITE"));
    setFieldIfExists("ciudadEmpresa", getValue("CIUDAD", "CITY"));

    setFieldIfExists("folio", getValue("FOLIO", "QUOTE NUMBER"));
    registrarFolioExistente(getValue("FOLIO", "QUOTE NUMBER"));
    const depositVisibility = getValue("MOSTRAR ANTICIPO PDF", "SHOW DEPOSIT PDF");
    if (depositVisibility !== undefined) document.getElementById("mostrarAnticipoPDF").checked = !["NO", "FALSE", "0"].includes(String(depositVisibility).trim().toUpperCase());
    setFieldIfExists("fecha", getValue("FECHA", "DATE"));

    const tipoServicioImportado = getValue("TIPO DE SERVICIO", "SERVICE TYPE");
    if (tipoServicioImportado !== undefined) {
      setFieldIfExists("tipoServicio", normalizeServiceType(tipoServicioImportado));
    }

    setFieldIfExists("cliente", getValue("CLIENTE", "CLIENT"));
    setFieldIfExists("contacto", getValue("CONTACTO", "CONTACT"));
    setFieldIfExists("correoCliente", getValue("CORREO CLIENTE", "CLIENT EMAIL"));
    setFieldIfExists("telefonoCliente", getValue("TELÉFONO CLIENTE", "CLIENT PHONE"));
    setFieldIfExists("proyecto", getValue("PROYECTO", "PROJECT"));
    setFieldIfExists("ubicacionProyecto", getValue("UBICACIÓN", "LOCATION"));

    setFieldIfExists("notas", getValue("NOTAS", "NOTES"));
    setFieldIfExists("terminos", getValue("TÉRMINOS", "TERMS"));
    setFieldIfExists("formaPago", getValue("FORMA DE PAGO", "PAYMENT TERMS"));

    const importQuoteMode = getValue("MODALIDAD", "QUOTE MODE");
    if (String(importQuoteMode || "").toLowerCase().includes("construct")) {
      document.getElementById("modoCotizador").value = "constructora";
      updateBuilderModeUI();
    }
    setFieldIfExists("catalogoReferencia", getValue("CATÁLOGO", "CATALOG REFERENCE"));
    const modoResicoRaw = getValue("RESICO TABLA", "RESICO TABLE");
    if (modoResicoRaw !== undefined) {
      const modo = String(modoResicoRaw || "").trim().toLowerCase();
      const modoResico = modo === "annual" ? "anual" : modo === "monthly" ? "mensual" : modo;
      if (modoResico === "mensual" || modoResico === "anual") {
        setFieldIfExists("resicoTabla", modoResico, { overwrite: true });
      }
    }

    const modoTasaImportado = String(getValue("RESICO MODO TASA", "RESICO RATE MODE") || "").trim().toLowerCase();
    if (!isConstructionMode() && ["manual", "automatico", "automatic"].includes(modoTasaImportado)) {
      document.getElementById("resicoModoTasa").value = modoTasaImportado === "manual" ? "manual" : "automatico";
      const tasaManualImportada = getValue("RESICO TASA MANUAL (%)", "MANUAL RESICO RATE (%)");
      if (modoTasaImportado === "manual" && tasaManualImportada !== undefined && tasaManualImportada !== "") {
        resicoTasaManualCapturada = String(tasaManualImportada);
      }
    }

    const anticipoImportado = getValue(
      "ANTICIPO (%)", "ANTICIPO PORCENTAJE", "PORCENTAJE ANTICIPO", "ANTICIPO SUGERIDO",
      "DEPOSIT (%)", "DEPOSIT PERCENTAGE", "SUGGESTED DEPOSIT"
    );
    if (anticipoImportado !== undefined) setPercentFieldIfExists("anticipo", anticipoImportado);

    const vigenciaImportada = getValue("VIGENCIA", "VALIDITY");
    if (typeof vigenciaImportada === "string") {
      const match = vigenciaImportada.match(/\d+/);
      if (match) setFieldIfExists("vigencia", match[0]);
    } else if (typeof vigenciaImportada === "number") {
      setFieldIfExists("vigencia", vigenciaImportada);
    }
  }

  if (conceptosSheet) {
    const conceptos = XLSX.utils.sheet_to_json(conceptosSheet, { defval: "" });
    const filasActuales = [...conceptosBody.querySelectorAll("tr.lwq-item-row")];

    if (filasActuales.length === 1) {
      const row = filasActuales[0];
      const concepto = row.querySelector(".concepto")?.value.trim() || "";
      const cantidad = parseFloat(row.querySelector(".cantidad")?.value) || 0;
      const precio = parseFloat(row.querySelector(".precio")?.value) || 0;
      const descuento = parseFloat(row.querySelector(".descuento")?.value) || 0;
      const defaultConcepts = [I18N.es.defaultProfessionalService, I18N.en.defaultProfessionalService];

      if (defaultConcepts.includes(concepto) && cantidad === 1 && precio === 0 && descuento === 0) {
        row.remove();
      }
    }

    conceptos.forEach(item => {
      const normalizedItem = {};
      Object.entries(item).forEach(([key, value]) => {
        normalizedItem[normalizeKey(key)] = value;
      });

      const getItemValue = (...keys) => {
        for (const key of keys) {
          const normalized = normalizeKey(key);
          if (Object.prototype.hasOwnProperty.call(normalizedItem, normalized)) return normalizedItem[normalized];
        }
        return undefined;
      };

      const concepto = getItemValue("CONCEPTO", "ITEM", "DESCRIPTION") || "";
      const cantidad = getItemValue("CANTIDAD", "QUANTITY") ?? 1;
      const precio = getItemValue("PRECIO_UNITARIO", "PRECIO UNITARIO", "UNIT_PRICE", "UNIT PRICE") ?? 0;
      const descuento = getItemValue("DESCUENTO_PORCENTAJE", "DESC. %", "DISCOUNT_PERCENTAGE", "DISC. %") ?? 0;

      const conceptoLimpio = String(concepto || "").trim();
      const precioNumerico = parseFloat(precio) || 0;
      if (!conceptoLimpio && !precioNumerico) return;

      const partida = getItemValue("PARTIDA", "ITEM CODE", "LINE", "LINEA ORIGINAL") || "";
      const unidad = getItemValue("UNIDAD", "UNIT") || "PZA";
      const costo = getItemValue("COSTO_UNITARIO_SIN_IVA", "COSTO UNITARIO SIN IVA", "UNIT COST EXCL. VAT", "UNIT_COST_EXCL_VAT");
      const ivaMayorista = getItemValue("IVA_MAYORISTA_PORCENTAJE", "IVA MAYORISTA (%)", "SUPPLIER VAT (%)", "SUPPLIER_VAT_PERCENTAGE");
      const gananciaPct = getItemValue("GANANCIA_PORCENTAJE", "GANANCIA (%)", "MARKUP (%)", "MARKUP_PERCENTAGE");
      crearFila({ ...lwqReadExcelCatalogFields(item), concepto: conceptoLimpio, cantidad, precio: costo === undefined || costo === "" ? precio : costo,
        ivaMayorista: ivaMayorista ?? 0, gananciaPct: gananciaPct ?? 0, descuento, partida, unidad });
    });

    if (!conceptosBody.querySelectorAll("tr.lwq-item-row").length) crearFila();
  }

  recalcularTodo();
  alert(t("importSuccess"));
}

function importarExcel(file) {
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      importarDesdeWorkbook(workbook);
    } catch (error) {
      console.error(error);
      alert(t("excelReadError"));
    }
  };

  reader.readAsArrayBuffer(file);
}

function traducirValorPredeterminadoParaExportar(value, key, targetLanguage) {
  const currentValue = String(value || "").trim();
  if (!currentValue) return value;

  const isKnownDefault = ["es", "en"].some(language =>
    currentValue === String(t(key, {}, language) || "").trim()
  );

  return isKnownDefault ? t(key, {}, targetLanguage) : value;
}

function prepararDatosParaIdiomaPDF(data, targetLanguage) {
  const result = { ...data };
  result.formaPago = traducirValorPredeterminadoParaExportar(
    data.formaPago,
    "defaultPaymentTerms",
    targetLanguage
  );
  result.terminos = traducirValorPredeterminadoParaExportar(
    data.terminos,
    "defaultTerms",
    targetLanguage
  );

  const translateItems = items => (items || []).map(item => ({
    ...item,
    concepto: traducirValorPredeterminadoParaExportar(
      item.concepto,
      "defaultProfessionalService",
      targetLanguage
    )
  }));

  result.conceptosBase = translateItems(data.conceptosBase);
  result.conceptos = translateItems(data.conceptos);
  return result;
}

function confirmarExportacionPDF() {
  if (!validarTipoCambioExportacion() || !validateBuilderExport()) return false;
  const data = obtenerDatosFormulario();
  if (isConstructionMode()) {
    return data.isrResicoMonto <= 0 || confirm(t("resicoMixedConfirm", {
      amount: formatMoney(data.isrResicoMonto),
      count: Object.values(data.builderBreakdown || {}).filter(x => (x.resico || 0) > 0).length
    }));
  }

  if (data.resicoDistribucionEstandar !== "unico" && data.isrResicoMonto > 0) {
    return confirm(t("standardResicoPdfConfirm", {
      amount:formatMoney(data.isrResicoMonto), count:data.standardResicoDesglose.length
    }));
  }
  if (data.conceptosBase.length > 1 && data.isrResicoMonto > 0) {
    const conceptoSeleccionado =
      data.conceptosBase[data.resicoConceptoIndex]?.concepto ||
      t("itemN", { n: data.resicoConceptoIndex + 1 });

    return confirm(
      `${t("beforePrint")}

` +
      `${t("resicoWillIntegrate", {
        amount: formatMoney(data.isrResicoMonto),
        number: data.resicoConceptoIndex + 1
      })}
` +
      `"${conceptoSeleccionado}"

` +
      t("resicoNotSeparate")
    );
  }

  return true;
}

function obtenerFilasResumenPDF(data) {
  const itemDiscount = amountCents(data.descuentoConceptosMonto) !== 0;
  const generalDiscount = amountCents(data.descuentoMonto) !== 0;
  const rows = [];
  if (itemDiscount || generalDiscount) {
    rows.push([t("grossSubtotal"), data.subtotalBruto]);
    if (itemDiscount) rows.push([`${t("itemDiscountPdf")} (${formatPercent(data.descuentoConceptosPorcentaje)}%)`, data.descuentoConceptosMonto]);
    if (generalDiscount) rows.push([t("generalDiscountShort"), data.descuentoMonto]);
  }
  rows.push([t("pdfSubtotal"), data.subtotal - data.descuentoMonto]);
  rows.push([t("vat"), data.ivaMonto]);
  return rows;
}

async function generarPDFEnIdioma(languageOverride = currentLanguage) {
  const previousLanguage = currentLanguage;
  const targetLanguage = languageOverride === "en" ? "en" : "es";
  currentLanguage = targetLanguage;

  try {
    const data = prepararDatosParaIdiomaPDF(
      obtenerDatosFormulario(),
      targetLanguage
    );

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "mm", "a4");

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 14;
    const footerHeight = 12;

    const primaryBlue = [18, 70, 140];
    const accentBlue = [35, 95, 170];
    const softGray = [245, 247, 250];
    const borderGray = [220, 226, 234];
    const textGray = [95, 105, 120];
    const darkText = [30, 35, 45];

    const contentWidth = pageWidth - (margin * 2);
    const usablePageBottom = pageHeight - footerHeight - 6;

    const fechaCotizacionVisual = formatearFechaVisual(data.fecha);
    const fechaExpiracion = calcularFechaExpiracion(data.fecha, data.vigencia);

    function addFooterToPage(pageNumber) {
      doc.setPage(pageNumber);

      const footerY = pageHeight - 10;
      doc.setDrawColor(...borderGray);
      doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);
      doc.text(`${data.empresa || DEFAULT_EMPRESA} | ${data.sitioEmpresa || DEFAULT_SITIO_EMPRESA}`, margin, footerY);
      doc.text(`${t("page")} ${pageNumber} ${t("of")} ${doc.getNumberOfPages()}`, pageWidth - margin, footerY, { align: "right" });
    }

    function addFooterToAllPages() {
      const totalPages = doc.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        addFooterToPage(i);
      }
    }

    function ensureSpace(currentY, neededHeight) {
      if (currentY + neededHeight > usablePageBottom) {
        doc.addPage();
        return 20;
      }
      return currentY;
    }

    function drawWrappedTextBlock({
      title,
      text,
      x = margin,
      y,
      width = contentWidth,
      titleColor = accentBlue,
      textColor = darkText,
      titleFontSize = 10,
      textFontSize = 9.2,
      lineHeight = 4.5,
      beforeGap = 0,
      afterGap = 6
    }) {
      let currentY = y + beforeGap;

      const safeText = (text || "").trim();
      if (!safeText) return currentY;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(titleFontSize);
      const titleHeight = 5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(textFontSize);
      const lines = doc.splitTextToSize(safeText, width);
      const bodyHeight = Math.max(4.5, lines.length * lineHeight);

      currentY = ensureSpace(currentY, titleHeight + bodyHeight + afterGap);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(titleFontSize);
      doc.setTextColor(...titleColor);
      doc.text(title, x, currentY);

      currentY += 5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(textFontSize);
      doc.setTextColor(...textColor);
      doc.text(lines, x, currentY);

      currentY += bodyHeight + afterGap;
      return currentY;
    }

    function getWrappedLines(text, width, fontSize = 9.2, fontStyle = "normal") {
      doc.setFont("helvetica", fontStyle);
      doc.setFontSize(fontSize);
      return doc.splitTextToSize(text || "-", width);
    }

    function drawInfoLine(label, value, x, y, width) {
      const labelText = `${label}: `;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.2);
      const labelWidth = doc.getTextWidth(labelText);

      const availableWidth = Math.max(20, width - labelWidth);
      const valueLines = getWrappedLines(value || "-", availableWidth, 9.2, "normal");

      doc.setTextColor(...darkText);
      doc.setFont("helvetica", "bold");
      doc.text(labelText, x, y);

      doc.setFont("helvetica", "normal");
      doc.text(valueLines, x + labelWidth, y);

      return Math.max(1, valueLines.length) * 4.5;
    }

    function drawInfoLineMeasure(label, value, width) {
      const labelText = `${label}: `;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.2);
      const labelWidth = doc.getTextWidth(labelText);

      const availableWidth = Math.max(20, width - labelWidth);
      const valueLines = getWrappedLines(value || "-", availableWidth, 9.2, "normal");
      return Math.max(1, valueLines.length) * 4.5;
    }

    function drawClientBox(y) {
      const boxX = margin;
      const boxW = contentWidth;
      const innerPadding = 4;
      const titleHeight = 7;
      const leftX = boxX + innerPadding;
      const rightX = boxX + boxW / 2 + 2;
      const colWidth = (boxW / 2) - innerPadding - 6;

      const leftHeights = [
        drawInfoLineMeasure(t("client"), data.cliente, colWidth),
        drawInfoLineMeasure(t("contact"), data.contacto, colWidth),
        drawInfoLineMeasure(t("email"), data.correoCliente, colWidth)
      ];

      const rightHeights = [
        drawInfoLineMeasure(t("phone"), data.telefonoCliente, colWidth),
        drawInfoLineMeasure(t("project"), data.proyecto, colWidth),
        drawInfoLineMeasure(t("location"), data.ubicacionProyecto, colWidth)
      ];

      const leftTotal = leftHeights.reduce((a, b) => a + b, 0);
      const rightTotal = rightHeights.reduce((a, b) => a + b, 0);
      const contentHeight = Math.max(leftTotal, rightTotal);
      const boxH = titleHeight + contentHeight + 8;

      let currentY = ensureSpace(y, boxH + 6);

      doc.setFillColor(...softGray);
      doc.roundedRect(boxX, currentY, boxW, boxH, 3, 3, "F");
      doc.setDrawColor(...borderGray);
      doc.roundedRect(boxX, currentY, boxW, boxH, 3, 3, "S");

      doc.setTextColor(...accentBlue);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text(t("clientInfoTitle"), boxX + innerPadding, currentY + 7);

      let leftY = currentY + 14;
      let rightY = currentY + 14;

      leftY += drawInfoLine(t("client"), data.cliente || "-", leftX, leftY, colWidth);
      leftY += drawInfoLine(t("contact"), data.contacto || "-", leftX, leftY, colWidth);
      leftY += drawInfoLine(t("email"), data.correoCliente || "-", leftX, leftY, colWidth);

      rightY += drawInfoLine(t("phone"), data.telefonoCliente || "-", rightX, rightY, colWidth);
      rightY += drawInfoLine(t("project"), data.proyecto || "-", rightX, rightY, colWidth);
      rightY += drawInfoLine(t("location"), data.ubicacionProyecto || "-", rightX, rightY, colWidth);

      return currentY + boxH + 6;
    }

    function drawServiceTypeBox(y) {
      const label = `${t("serviceTypePdf")}:`;
      const labelWidth = 34;
      const textWidth = contentWidth - 8 - labelWidth;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      const modeText = data.modoCotizador === "constructora"
        ? `${t("constructionModeDescription")}${data.catalogoReferencia ? " | " + t("catalogRefLabel") + ": " + data.catalogoReferencia : ""}`
        : (data.tipoServicioLabel || getServiceTypeLabel(data.tipoServicio) || "-");
      const valueLines = doc.splitTextToSize(modeText, textWidth);
      const boxH = Math.max(12, 8 + (valueLines.length * 4.5));

      let currentY = ensureSpace(y, boxH + 6);

      doc.setFillColor(250, 251, 253);
      doc.roundedRect(margin, currentY, contentWidth, boxH, 2, 2, "F");
      doc.setDrawColor(...borderGray);
      doc.roundedRect(margin, currentY, contentWidth, boxH, 2, 2, "S");

      doc.setFont("helvetica", "bold");
      doc.setTextColor(...accentBlue);
      doc.setFontSize(10);
      doc.text(label, margin + 4, currentY + 7);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(...darkText);
      doc.setFontSize(9.5);
      doc.text(valueLines, margin + 4 + labelWidth, currentY + 7);

      return currentY + boxH + 6;
    }

    function drawFinancialSummary(y) {
      const showDeposit = data.mostrarAnticipoPDF !== false;
      const leftBoxW = 92;
      const rightBoxW = 82;
      const leftX = margin;
      const rightX = pageWidth - margin - rightBoxW;
      const leftH = 50;
      const rows = obtenerFilasResumenPDF(data);
      const rightH = 14 + rows.length * 5.5 + 9;
      const rowH = Math.max(showDeposit ? leftH : 0, rightH);
      // No se reserva espacio para el anticipo oculto; el resumen cabe en la hoja actual si hay espacio.
      const currentY = ensureSpace(y, rowH + 2);

      if (showDeposit) {
        doc.setFillColor(236, 244, 255);
        doc.roundedRect(leftX, currentY, leftBoxW, leftH, 3, 3, "F");
        doc.setDrawColor(205, 223, 245);
        doc.roundedRect(leftX, currentY, leftBoxW, leftH, 3, 3, "S");

        const anticipoLabelPdf = data.anticipoLabel || getAnticipoComercialLabel(data.anticipo);
        const metodoPagoPdf = data.metodoPagoClave || getMetodoPagoInfo(data.anticipo).clave;
        const saldoTextoPdf = (data.saldoPendiente || 0) > 0
          ? `${t("balanceDue")}: ${formatMoney(data.saldoPendiente)}`
          : t("fullQuotePayment");

        doc.setFont("helvetica", "bold");
        doc.setTextColor(...accentBlue);
        doc.setFontSize(8.2);
        doc.text(t("suggestedDeposit"), leftX + 4, currentY + 6);

        doc.setFont("helvetica", "bold");
        doc.setTextColor(...primaryBlue);
        doc.setFontSize(9.4);
        doc.text(anticipoLabelPdf, leftX + 4, currentY + 11.5);

        doc.setFont("helvetica", "bold");
        doc.setTextColor(...primaryBlue);
        doc.setFontSize(12);
        doc.text(formatMoney(data.anticipoMonto), leftX + 4, currentY + 18.5);

        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(205, 223, 245);
        doc.roundedRect(leftX + 4, currentY + 22, leftBoxW - 8, 7, 2, 2, "FD");

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.1);
        doc.setTextColor(...textGray);
        const metodoPagoText = `${t("method")}: ${metodoPagoPdf}`;
        const metodoPagoLines = doc.splitTextToSize(metodoPagoText, leftBoxW - 12);
        doc.text(metodoPagoLines.slice(0, 1), leftX + 6, currentY + 26.6);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(...textGray);
        const saldoLines = doc.splitTextToSize(saldoTextoPdf, leftBoxW - 8);
        doc.text(saldoLines.slice(0, 2), leftX + 4, currentY + 35);

        // Condición de liquidación destacada en el PDF (solo si existe saldo pendiente).
        // Es un elemento visual: no modifica importes, cálculos ni la lógica PPD/PUE.
        if ((data.saldoPendiente || 0) > 0) {
          const bandX = leftX + 4;
          const bandY = currentY + 38.5;
          const bandW = leftBoxW - 8;
          const bandH = 9.5;

          // Banda azul de alto contraste para identificar de inmediato el vencimiento del saldo.
          doc.setFillColor(28, 76, 145);
          doc.roundedRect(bandX, bandY, bandW, bandH, 2, 2, "F");

          // Palomita blanca sobre círculo verde, dibujada de forma vectorial en el PDF.
          const checkCX = bandX + 6.2;
          const checkCY = bandY + bandH / 2;
          doc.setFillColor(35, 171, 97);
          doc.circle(checkCX, checkCY, 3, "F");
          doc.setDrawColor(255, 255, 255);
          doc.setLineWidth(0.65);
          doc.line(checkCX - 1.5, checkCY, checkCX - 0.35, checkCY + 1.15);
          doc.line(checkCX - 0.35, checkCY + 1.15, checkCX + 1.75, checkCY - 1.2);
          doc.setLineWidth(0.2);

          doc.setFont("helvetica", "bold");
          const bandLabel = t("balancePaymentTiming");
          doc.setFontSize(8.1);
          // Ajuste de texto para no rebasar la banda al traducir el PDF al inglés.
          const bandTextMaxW = bandW - 18;
          if (doc.getTextWidth(bandLabel) > bandTextMaxW) doc.setFontSize(7.2);
          doc.setTextColor(255, 255, 255);
          doc.text(bandLabel, bandX + 12.5, bandY + 6.3);
        }
      }
      doc.setFillColor(...softGray);
      doc.roundedRect(rightX, currentY, rightBoxW, rightH, 3, 3, "F");
      doc.setDrawColor(...borderGray);
      doc.roundedRect(rightX, currentY, rightBoxW, rightH, 3, 3, "S");
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...accentBlue);
      doc.setFontSize(9.4);
      doc.text(t("financialSummary"), rightX + rightBoxW / 2, currentY + 6.5, { align: "center" });
      let rowY = currentY + 13;
      for (const [label, amount] of rows) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.8);
        doc.setTextColor(...textGray);
        doc.text(`${label}:`, rightX + 4, rowY);
        doc.setTextColor(...darkText);
        doc.text(formatMoney(amount), rightX + rightBoxW - 4, rowY, { align: "right" });
        rowY += 5.5;
      }
      doc.setDrawColor(...borderGray);
      doc.line(rightX + 4, rowY - 3, rightX + rightBoxW - 4, rowY - 3);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...primaryBlue);
      doc.setFontSize(9.2);
      doc.text(`${t("total")}:`, rightX + 4, rowY + 2);
      doc.text(formatMoney(data.total), rightX + rightBoxW - 4, rowY + 2, { align: "right" });
      return currentY + rowH + 8;
    }

        const headerX = margin;
    const headerY = 10;
    const headerW = contentWidth;
    const headerH = 38;

    doc.setFillColor(...primaryBlue);
    doc.roundedRect(headerX, headerY, headerW, headerH, 4, 4, "F");

    const logoBoxX = headerX + 6;
    const logoBoxY = headerY + 5;
    const logoBoxW = 30;
    const logoBoxH = 28;

    const quoteBoxW = 50;
    const quoteBoxH = 31;
    const quoteBoxX = headerX + headerW - quoteBoxW - 4;
    const quoteBoxY = headerY + 4;

    doc.setFillColor(255, 255, 255);
    doc.roundedRect(quoteBoxX, quoteBoxY, quoteBoxW, quoteBoxH, 3, 3, "F");

    try {
      let logo = null;
      const logoCandidates = ["assets/logo-pdf.png", "assets/logo.png"];
      for (const logoPath of logoCandidates) {
        try {
          logo = await loadImageAsDataURL(`${logoPath}?v=${Date.now()}`);
          break;
        } catch (logoError) {
          console.warn(logoError.message);
        }
      }

      if (!logo) throw new Error(t("logoLoadError", { src: logoCandidates.join(" / ") }));

      const maxW = logoBoxW;
      const maxH = logoBoxH;
      const ratio = Math.min(maxW / logo.width, maxH / logo.height);
      const drawW = logo.width * ratio;
      const drawH = logo.height * ratio;
      const drawX = logoBoxX + (logoBoxW - drawW) / 2;
      const drawY = logoBoxY + (logoBoxH - drawH) / 2;

      doc.addImage(logo.dataUrl, "PNG", drawX, drawY, drawW, drawH);
    } catch (e) {
      console.warn(e.message);
    }

    const infoX = headerX + 44;
    const infoY = headerY + 8;
    const infoW = quoteBoxX - infoX - 6;

    doc.setTextColor(255, 255, 255);

    let empresaFontSize = 15;
    doc.setFont("helvetica", "bold");

    while (empresaFontSize >= 10) {
      doc.setFontSize(empresaFontSize);
      const lines = doc.splitTextToSize(data.empresa || DEFAULT_EMPRESA, infoW);
      if (lines.length <= 2) break;
      empresaFontSize -= 1;
    }

    doc.setFontSize(empresaFontSize);
    const empresaLines = doc.splitTextToSize(data.empresa || DEFAULT_EMPRESA, infoW);
    doc.text(empresaLines, infoX, infoY);

    const empresaTextHeight = empresaLines.length * (empresaFontSize * 0.42);
    let lineY = infoY + empresaTextHeight + 2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);

    const contactoLines = [
      data.correoEmpresa || DEFAULT_CORREO_EMPRESA,
      data.telefonoEmpresa || DEFAULT_TELEFONO_EMPRESA,
      data.sitioEmpresa || DEFAULT_SITIO_EMPRESA
    ];

    contactoLines.forEach(line => {
      const wrapped = doc.splitTextToSize(line, infoW);
      doc.text(wrapped, infoX, lineY);
      lineY += wrapped.length * 4.2;
    });

    doc.setTextColor(...primaryBlue);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(t("quoteTitle"), quoteBoxX + quoteBoxW / 2, quoteBoxY + 6.8, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.text(`${t("folio")}: ${data.folio || "-"}`, quoteBoxX + 4, quoteBoxY + 12);
    doc.text(`${t("date")}: ${fechaCotizacionVisual || "-"}`, quoteBoxX + 4, quoteBoxY + 17);
    doc.text(`${t("validityDays").replace(" (días)", "").replace(" (days)", "")}: ${data.vigencia || "-"} ${t("days")}`, quoteBoxX + 4, quoteBoxY + 22);
    doc.text(`${t("expires")}: ${fechaExpiracion || "-"}`, quoteBoxX + 4, quoteBoxY + 27);

    let y = headerY + headerH + 8;

    y = drawClientBox(y);
    y = drawServiceTypeBox(y);

    const isBuilderPdf = data.modoCotizador === "constructora";
    const table = lwqPdfTable(data.conceptos, isBuilderPdf);
    const totalWeight = table.cols.reduce((sum,c)=>sum+c[1],0);
    const widths = Object.fromEntries(table.cols.map((c,i)=>[i,{cellWidth:contentWidth*c[1]/totalWeight,halign:c[2]}]));
    doc.autoTable({
      startY: y,
      head: [table.cols.map(c=>c[0])],
      body: table.body,
      theme: "grid",
      margin: { left: margin, right: margin, bottom: footerHeight + 4 },
      styles: {
        fontSize: table.cols.length > 7 ? 7.2 : 8.8,
        cellPadding: table.cols.length > 7 ? 1.6 : 3,
        textColor: darkText,
        lineColor: borderGray,
        lineWidth: 0.2,
        overflow: "linebreak",
        valign: "middle"
      },
      headStyles: {
        fillColor: primaryBlue,
        textColor: [255, 255, 255],
        fontStyle: "bold"
      },
      alternateRowStyles: {
        fillColor: [252, 252, 252]
      },
      columnStyles: widths,
      rowPageBreak: "avoid",
      didDrawPage: function () {}
    });

    let finalY = doc.lastAutoTable.finalY + 8;

    y = drawFinancialSummary(finalY);

    const formaPagoTexto = data.formaPago || t("defaultPaymentTerms");
    y = drawWrappedTextBlock({
      title: t("paymentTermsTitle"),
      text: formaPagoTexto,
      y: y,
      width: contentWidth
    });

    if (data.terminos && data.terminos.trim()) {
      const terminosCompletos =
        `${isBuilderPdf
          ? (targetLanguage === "en"
            ? `Unit prices are stated in ${data.monedaDescripcion} before VAT; VAT is shown in the financial summary.`
            : `Los precios unitarios están expresados en ${data.monedaDescripcion} antes de IVA; el IVA se desglosa en el resumen financiero.`)
          : t("allPricesClause", { currency: data.monedaDescripcion })} ${data.terminos.trim()}${data.moneda === "USD" && data.tipoCambioMXN ? " " + t("fxPdfText", {rate:formatFXRate(data.tipoCambioMXN)}) : ""}`;

      y = drawWrappedTextBlock({
        title: t("termsTitle"),
        text: terminosCompletos,
        y: y,
        width: contentWidth
      });
    }

    if (data.notas && data.notas.trim()) {
      y = drawWrappedTextBlock({
        title: t("notesTitle"),
        text: data.notas.trim(),
        y: y,
        width: contentWidth
      });
    }

    for (let index = 0; index < data.pdfImages.length; index += data.pdfImageColumns) {
      const images = data.pdfImages.slice(index, index + data.pdfImageColumns);
      const columnWidth = images.length === 2 ? (contentWidth - pdfImageColumnGap) / 2 : contentWidth;
      const row = images.map(image => {
        const title = image.title.replace(/\s+/g, " ").trim();
        const caption = image.description.replace(/\s+/g, " ").trim();
        const titleLines = title ? getWrappedLines(title, columnWidth, 10, "bold") : [];
        const captionLines = caption ? getWrappedLines(caption, columnWidth, 9.2) : [];
        const titleHeight = titleLines.length ? titleLines.length * 4.5 + 2 : 0;
        const captionHeight = captionLines.length ? captionLines.length * 4.5 + 3 : 0;
        const availableHeight = usablePageBottom - 20 - 6 - titleHeight - captionHeight;
        const height = Math.min(columnWidth * image.width / 100 / image.ratio, pdfImageMaxHeight, availableHeight);
        return { image, height, width: height * image.ratio, titleLines, captionLines, titleHeight, captionHeight };
      });

      const rowHeight = Math.max(...row.map(item => item.titleHeight + item.height + item.captionHeight)) + 6;
      y = ensureSpace(y, rowHeight);
      row.forEach(({ image, height, width, titleLines, captionLines, titleHeight }, column) => {
        const x = margin + column * (columnWidth + pdfImageColumnGap);
        const alignment = pdfImageAlignments[image.alignment];
        const imageX = x + (columnWidth - width) * alignment;
        const textX = x + columnWidth * alignment;
        const textOptions = { align: image.alignment };
        const imageY = y + 3 + titleHeight;

        if (titleLines.length) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(10);
          doc.setTextColor(...accentBlue);
          doc.text(titleLines, textX, y + 6.5, textOptions);
        }
        doc.addImage(image.src, "JPEG", imageX, imageY, width, height);
        if (captionLines.length) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(9.2);
          doc.setTextColor(...darkText);
          doc.text(captionLines, textX, imageY + height + 5, textOptions);
        }
      });
      y += rowHeight;
    }

    addFooterToAllPages();

    const languageSuffix = targetLanguage === "en" ? "EN" : "ES";
    const filePrefix = isBuilderPdf ? t("constructionFileName") : t("quoteFilePrefix");
    const nombreArchivo = `${filePrefix}_${(data.folio || t("noFolio")).replace(/\s+/g, "_")}_${languageSuffix}.pdf`;
    doc.save(nombreArchivo);
    return true;

  } catch (error) {
    console.error(error);
    alert(t("pdfError", {}, previousLanguage));
    return false;
  } finally {
    currentLanguage = previousLanguage;
    recalcularTodo();
  }
}

async function exportarPDF() {
  if (!confirmarExportacionPDF()) return;

  const selectorPDF = asegurarSelectorIdiomaPDF();
  const selectedMode = selectorPDF?.value || "current";
  localStorage.setItem("linkwich_pdf_output_language", selectedMode);
  const interfaceLanguage = currentLanguage;
  const languages = selectedMode === "both"
    ? ["es", "en"]
    : [selectedMode === "current" ? interfaceLanguage : selectedMode];

  const originalButtonText = btnPDF.textContent;
  btnPDF.disabled = true;

  try {
    for (const language of languages) {
      const generated = await generarPDFEnIdioma(language);
      if (!generated) break;
    }
  } finally {
    currentLanguage = interfaceLanguage;
    btnPDF.disabled = false;
    btnPDF.textContent = t("generatePdf", {}, interfaceLanguage) || originalButtonText;
    recalcularTodo();
  }
}

function exportarExcel(internalControl = false) {
  if (!validarTipoCambioExportacion() || !validateBuilderExport()) return;
  if (isConstructionMode()) return exportarExcelConstructora(!!internalControl);
  const data = obtenerDatosFormulario();
  const wb = XLSX.utils.book_new();
  const isEnglish = currentLanguage === "en";

  const labels = isEnglish ? {
    company: "COMPANY", companyEmail: "COMPANY EMAIL", companyPhone: "COMPANY PHONE", website: "WEBSITE", city: "CITY",
    folio: "QUOTE NUMBER", date: "DATE", visualDate: "FORMATTED DATE", expires: "EXPIRES", validity: "VALIDITY", serviceType: "SERVICE TYPE",
    client: "CLIENT", contact: "CONTACT", clientEmail: "CLIENT EMAIL", clientPhone: "CLIENT PHONE", project: "PROJECT", location: "LOCATION",
    paymentTerms: "PAYMENT TERMS", paymentMethod: "PAYMENT METHOD", depositPct: "DEPOSIT (%)", resicoTable: "RESICO TABLE",
    resicoRate: "RESICO RATE (%)", resicoRateMode: "RESICO RATE MODE", resicoManualRate: "MANUAL RESICO RATE (%)", resicoItem: "RESICO ITEM", currency: "CURRENCY", currencyDescription: "CURRENCY DESCRIPTION",
    grossBaseSubtotal: "GROSS BASE SUBTOTAL", baseItemDiscount: "BASE ITEM DISCOUNT", baseItemDiscountPct: "BASE ITEM DISCOUNT (%)",
    originalBaseSubtotal: "ORIGINAL BASE SUBTOTAL", originalBaseBeforeVat: "ORIGINAL BASE BEFORE VAT", integratedResico: "RESICO INCLUDED IN PRICE",
    clientGrossSubtotal: "CLIENT GROSS SUBTOTAL", clientItemDiscount: "CLIENT ITEM DISCOUNT", clientItemDiscountPct: "CLIENT ITEM DISCOUNT (%)",
    clientSubtotal: "CLIENT SUBTOTAL", generalDiscount: "GENERAL DISCOUNT", totalDiscount: "TOTAL DISCOUNT", totalDiscountPct: "TOTAL DISCOUNT (%)",
    vat: "VAT", total: "TOTAL", estimatedNetResico: "ESTIMATED NET AFTER RESICO", suggestedDeposit: "DEPOSIT",
    outstandingBalance: "OUTSTANDING BALANCE", notes: "NOTES", terms: "TERMS", language: "LANGUAGE"
  } : {
    company: "EMPRESA", companyEmail: "CORREO EMPRESA", companyPhone: "TELÉFONO EMPRESA", website: "SITIO WEB", city: "CIUDAD",
    folio: "FOLIO", date: "FECHA", visualDate: "FECHA VISUAL", expires: "EXPIRA", validity: "VIGENCIA", serviceType: "TIPO DE SERVICIO",
    client: "CLIENTE", contact: "CONTACTO", clientEmail: "CORREO CLIENTE", clientPhone: "TELÉFONO CLIENTE", project: "PROYECTO", location: "UBICACIÓN",
    paymentTerms: "FORMA DE PAGO", paymentMethod: "MÉTODO DE PAGO", depositPct: "ANTICIPO (%)", resicoTable: "RESICO TABLA",
    resicoRate: "RESICO TASA (%)", resicoRateMode: "RESICO MODO TASA", resicoManualRate: "RESICO TASA MANUAL (%)", resicoItem: "RESICO CONCEPTO", currency: "MONEDA", currencyDescription: "DESCRIPCIÓN MONEDA",
    grossBaseSubtotal: "SUBTOTAL BRUTO BASE", baseItemDiscount: "DESCUENTO POR CONCEPTOS BASE", baseItemDiscountPct: "DESCUENTO POR CONCEPTOS BASE (%)",
    originalBaseSubtotal: "SUBTOTAL BASE ORIGINAL", originalBaseBeforeVat: "BASE ORIGINAL SIN IVA", integratedResico: "RESICO INTEGRADO AL PRECIO",
    clientGrossSubtotal: "SUBTOTAL BRUTO CLIENTE", clientItemDiscount: "DESCUENTO POR CONCEPTOS CLIENTE", clientItemDiscountPct: "DESCUENTO POR CONCEPTOS CLIENTE (%)",
    clientSubtotal: "SUBTOTAL CLIENTE", generalDiscount: "DESCUENTO GENERAL", totalDiscount: "DESCUENTO TOTAL", totalDiscountPct: "DESCUENTO TOTAL (%)",
    vat: "IVA", total: "TOTAL", estimatedNetResico: "NETO ESTIMADO RESICO", suggestedDeposit: "ANTICIPO",
    outstandingBalance: "SALDO PENDIENTE", notes: "NOTAS", terms: "TÉRMINOS", language: "IDIOMA"
  };

  const resicoTableLabel = data.resicoTabla === "anual"
    ? (isEnglish ? "annual" : "anual")
    : (isEnglish ? "monthly" : "mensual");

  const hojaResumen = [
    [labels.company, data.empresa],
    [labels.companyEmail, data.correoEmpresa],
    [labels.companyPhone, data.telefonoEmpresa],
    [labels.website, data.sitioEmpresa],
    [labels.city, data.ciudadEmpresa],
    [],
    [labels.folio, data.folio],
    [labels.date, data.fecha],
    [labels.visualDate, data.fechaVisual],
    [labels.expires, data.fechaExpiracion],
    [labels.validity, `${data.vigencia} ${t("days")}`],
    [labels.serviceType, data.tipoServicioLabel],
    [labels.language, isEnglish ? "English" : "Español"],
    [],
    [labels.client, data.cliente],
    [labels.contact, data.contacto],
    [labels.clientEmail, data.correoCliente],
    [labels.clientPhone, data.telefonoCliente],
    [labels.project, data.proyecto],
    [labels.location, data.ubicacionProyecto],
    [],
    [labels.paymentTerms, data.formaPago],
    [labels.paymentMethod, data.metodoPagoClave],
    [labels.depositPct, data.anticipo],
    [isEnglish ? "SHOW DEPOSIT PDF" : "MOSTRAR ANTICIPO PDF", data.mostrarAnticipoPDF ? "SI" : "NO"],
    ...(internalControl ? [[t("profitTotal"), data.gananciaTotal]] : []),
    [labels.resicoTable, resicoTableLabel],
    [labels.resicoRate, data.resicoTasa],
    [labels.resicoRateMode, data.resicoModoTasa],
    [labels.resicoManualRate, data.resicoModoTasa === "manual" ? Number(data.resicoTasaManual) : ""],
    [labels.resicoItem, (data.resicoDistribucionEstandar === "unico"
      ? `#${(data.resicoConceptoIndex || 0) + 1}`
      : (data.standardResicoDesglose || []).map(item => `#${item.index + 1}`).join(", "))],
    [labels.currency, data.moneda],
    [labels.currencyDescription, data.monedaDescripcion],
    [t("fxExcelRate"), data.tipoCambioMXN || ""],
    [t("fxExcelDate"), data.tipoCambioFecha || ""],
    [t("fxExcelSource"), data.tipoCambioFuente || ""],
    [],
    [labels.grossBaseSubtotal, data.subtotalBrutoBase],
    [labels.baseItemDiscount, data.descuentoConceptosBase],
    [labels.baseItemDiscountPct, data.descuentoConceptosPorcentajeBase],
    [labels.originalBaseSubtotal, data.subtotalBase],
    [labels.originalBaseBeforeVat, data.subtotalConDescuentoBase],
    [labels.integratedResico, data.isrResicoMonto],
    [labels.clientGrossSubtotal, data.subtotalBruto],
    [labels.clientItemDiscount, data.descuentoConceptosMonto],
    [labels.clientItemDiscountPct, data.descuentoConceptosPorcentaje],
    [labels.clientSubtotal, data.subtotal],
    [labels.generalDiscount, data.descuentoMonto],
    [labels.totalDiscount, data.descuentoTotalMonto],
    [labels.totalDiscountPct, data.descuentoTotalPorcentaje],
    [labels.vat, data.ivaMonto],
    [labels.total, data.total],
    [labels.estimatedNetResico, data.netoEstimadoResico],
    [labels.suggestedDeposit, data.anticipoMonto],
    [labels.outstandingBalance, data.saldoPendiente],
    [],
    [labels.notes, data.notas],
    [labels.terms, data.terminos]
  ];

  const hojaConceptos = data.conceptos.map(item => isEnglish ? {
    ...lwqExcelCatalogFields(item),
    No: item.no,
    Item: item.concepto,
    Quantity: item.cantidad,
    Unit: item.unidad,
    Unit_Price: item.precio,
    Discount_Percentage: item.descuento,
    Amount: item.importe
  } : {
    ...lwqExcelCatalogFields(item),
    No: item.no,
    Concepto: item.concepto,
    Cantidad: item.cantidad,
    Unidad: item.unidad,
    Precio_Unitario: item.precio,
    Descuento_Porcentaje: item.descuento,
    Importe: item.importe
  });

  const wsResumen = XLSX.utils.aoa_to_sheet(hojaResumen);
  const wsConceptos = XLSX.utils.json_to_sheet(internalControl ? agregarColumnasExcelEditable(hojaConceptos, data) : hojaConceptos);

  XLSX.utils.book_append_sheet(wb, wsResumen, t("summarySheet"));
  XLSX.utils.book_append_sheet(wb, wsConceptos, t("itemsSheet"));

  lwqAddVisualCatalog(wb, data);
  if (internalControl) agregarDatosExcelEditable(wb, data);
  const nombreArchivo = `${t("quoteFilePrefix")}_${(data.folio || t("noFolio")).replace(/\s+/g, "_")}${internalControl ? "_INTERNO" : ""}.xlsx`;
  XLSX.writeFile(wb, nombreArchivo);
}


function exportarExcelConstructora(internalControl = false) {
  const d = obtenerDatosFormulario();
  const wb = XLSX.utils.book_new();
  const en = currentLanguage === "en";
  const resumen = [
    [en ? "COMPANY" : "EMPRESA", d.empresa],
    [en ? "QUOTE MODE" : "MODALIDAD", "constructora"],
    [en ? "CATALOG REFERENCE" : "CATÁLOGO", d.catalogoReferencia],
    [en ? "QUOTE NUMBER" : "FOLIO", d.folio],
    [en ? "DATE" : "FECHA", d.fecha],
    [en ? "CURRENCY" : "MONEDA", d.moneda],
    [t("fxExcelRate"), d.tipoCambioMXN || ""],
    [t("fxExcelDate"), d.tipoCambioFecha || ""],
    [t("fxExcelSource"), d.tipoCambioFuente || ""],
    [en ? "CLIENT" : "CLIENTE", d.cliente],
    [en ? "PROJECT" : "PROYECTO", d.proyecto],
    [en ? "LOCATION" : "UBICACIÓN", d.ubicacionProyecto],
    [],
    [en ? "NET SUBTOTAL" : "SUBTOTAL NETO", d.subtotalConDescuentoBase + d.builderTotalIndirectos + d.isrResicoMonto],
    [en ? "VAT" : "IVA", d.ivaMonto],
    [en ? "TOTAL" : "TOTAL", d.total],
    [en ? "DEPOSIT (%)" : "ANTICIPO (%)", d.anticipo],
    [en ? "SHOW DEPOSIT PDF" : "MOSTRAR ANTICIPO PDF", d.mostrarAnticipoPDF ? "SI" : "NO"],
    [en ? "PAYMENT TERMS" : "FORMA DE PAGO", d.formaPago],
    [en ? "NOTES" : "NOTAS", d.notas],
    [en ? "TERMS" : "TÉRMINOS", d.terminos]
  ];
  const items = d.conceptos.map(item => en ? {
    ...lwqExcelCatalogFields(item),
    "Item code": item.partida || String(item.no), "Item": item.concepto,
    "Quantity": item.cantidad, "Unit": item.unidad || "PZA",
    "Unit price": item.precio, "Discount (%)": item.descuento, "Amount": item.importe
  } : {
    ...lwqExcelCatalogFields(item),
    "Partida": item.partida || String(item.no), "Concepto": item.concepto,
    "Cantidad": item.cantidad, "Unidad": item.unidad || "PZA",
    "Precio_Unitario": item.precio, "Descuento_Porcentaje": item.descuento, "Importe": item.importe
  });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(resumen), en ? "Summary" : "Resumen");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(internalControl ? agregarColumnasExcelEditable(items, d) : items), en ? "Items" : "Conceptos");
  if (internalControl) {
    const table = d.conceptosBase.map((item, i) => {
      const share = d.builderBreakdown[item.rowId] || { resico: 0, indirectos: 0 };
      const options = ensureBuilderAllocation(item.rowId);
      const final = d.conceptos[i];
      return {
        "Partida": item.partida || i+1, "Concepto": item.concepto,
        "Base precio unitario": item.precio, "Cantidad": item.cantidad,
        "Unidad": item.unidad, "Ind. asignados ANTES desc. general": share.indirectos,
        "RESICO asignado ANTES desc. general": share.resico,
        "Partida indirectos": options.indirectos ? "SI" : "NO",
        "% manual indirectos": options.indirectosPct,
        "Partida RESICO": options.resico ? "SI" : "NO",
        "% manual RESICO": options.resicoPct,
        "Precio unitario cliente": final.precio, "Importe cliente": final.importe
      };
    });
    const sheet = XLSX.utils.json_to_sheet(table);
    XLSX.utils.book_append_sheet(wb, sheet, "Control Interno");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
      ["Catalogo", d.catalogoReferencia], ["Bolsa base", d.indirectoBase],
      ["Incremento bolsa (%)", d.indirectoPorcentaje],
      ["Bolsa total", d.builderTotalIndirectos],
      ["RESICO estimado", d.isrResicoMonto],
      ["Tasa (%)", d.resicoTasa], ["Base imponible sin IVA (estimada)", d.subtotalConDescuentoBase + d.builderTotalIndirectos],
      ["Metodo indirectos", d.metodoIndirectosDistribucion], ["Metodo RESICO", d.metodoResicoDistribucion],
      ["NOTA", "Control comercial interno: no compartir con el cliente."],
      ["ADVERTENCIA", "RESICO es un cálculo estimado del cotizador, no una determinación fiscal. Confirmar con contador."]
    ]), "Parametros Internos");
  }
  lwqAddVisualCatalog(wb, d);
  if (internalControl) agregarDatosExcelEditable(wb, d);
  const filename = `${t("constructionFileName")}_${String(d.folio || "sin_folio").replace(/[^A-Za-z0-9_-]/g,"_")}${internalControl ? "_INTERNO" : "_CLIENTE"}.xlsx`;
  XLSX.writeFile(wb, filename);
}

document.getElementById("folio")?.addEventListener("change", event => registrarFolioExistente(event.target.value));

btnAgregarFila.addEventListener("click", () => crearFila());
btnAgregarFilaTop.addEventListener("click", () => crearFila());
btnPDF.addEventListener("click", exportarPDF);
btnExcel.addEventListener("click", () => exportarExcel(true));
document.getElementById("btnExcelCliente")?.addEventListener("click", () => exportarExcel(false));

btnNuevo.addEventListener("click", () => {
  if (confirm(t("clearConfirm"))) {
    limpiarFormulario();
  }
});

btnGuardar.addEventListener("click", guardarBorrador);
btnCargar.addEventListener("click", cargarBorrador);

if (btnImportarExcel && inputImportarExcel) {
  btnImportarExcel.addEventListener("click", () => inputImportarExcel.click());
  inputImportarExcel.addEventListener("change", e => {
    const file = e.target.files?.[0];
    importarExcel(file);
    e.target.value = "";
  });
}

const idiomaSelect = document.getElementById("idioma");
if (idiomaSelect) {
  idiomaSelect.addEventListener("change", event => applyLanguage(event.target.value));
}

[
  ivaInput,
  descuentoGeneralInput,
  anticipoInput,
  document.getElementById("resicoTabla"),
  document.getElementById("resicoConceptoIndex")
]
  .filter(Boolean)
  .forEach(el => {
    el.addEventListener("input", recalcularTodo);
    el.addEventListener("change", recalcularTodo);
  });

const resicoModoTasaEl = document.getElementById("resicoModoTasa");
resicoModoTasaEl?.addEventListener("change", () => {
  if (getResicoModoTasa() === "manual" && resicoTasaManualCapturada === null) {
    // La primera vez se parte de la tasa automatica visible en pantalla.
    resicoTasaManualCapturada = String(isrResicoInput?.value ?? "0");
  }
  recalcularTodo();
});
isrResicoInput?.addEventListener("input", () => {
  if (isConstructionMode() || getResicoModoTasa() !== "manual") return;
  resicoTasaManualCapturada = isrResicoInput.value;
  recalcularTodo();
});

aplicarDatosEmpresaPorDefecto({ overwrite: false });
inicializarFX();

const selectorPDFInicial = asegurarSelectorIdiomaPDF();
if (selectorPDFInicial) {
  const savedPdfMode = localStorage.getItem("linkwich_pdf_output_language");
  if (["current", "es", "en", "both"].includes(savedPdfMode)) {
    selectorPDFInicial.value = savedPdfMode;
  }
  selectorPDFInicial.addEventListener("change", () => {
    localStorage.setItem("linkwich_pdf_output_language", selectorPDFInicial.value);
  });
}

if (anticipoInput && !String(anticipoInput.value || "").trim()) {
  anticipoInput.value = DEFAULT_ANTICIPO;
}

if (!document.getElementById("folio").value.trim()) {
  generarNuevoFolio();
}

initializeCommercialNotesAssistant();
initBuilderMode();
initStandardResico();

applyLanguage(currentLanguage, { translateDefaults: true, recalculate: false, persist: false });

crearFila({
  concepto: t("defaultProfessionalService"),
  cantidad: 1,
  precio: 0,
  descuento: 0
});

recalcularTodo();

consumirPrellenadoPendiente();

if (window.parent && window.parent !== window) {
  window.parent.postMessage({ type: "LINKWICH_PRO_QUOTE_READY" }, "*");
}
