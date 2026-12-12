/* Real Nasdaq-listed companies in the Markets catalog.
   Identity only: ticker and company name are checked against Nasdaq Trader's official symbol directory
   (nasdaqlisted.txt, file created 2026-12-11 18:01; the matching lines are kept in fixtures/nasdaq-listed.txt and
   checked by catalog.test.js). Sector and theme are TradeQuest's own grouping for browsing. Descriptions name stable,
   well-known business lines only, with no figures, rankings or forecasts.
   PRICES ARE NOT REAL. TradeQuest has no licensed market-data feed, so every price for these companies comes from
   the TradeQuest simulator and is labelled "Simulated price" wherever it appears. The simulator starts each one from
   a synthetic level (see anchor() in core.js), not from the company's actual share price, and gives real companies
   no company-specific news, so no headline is ever invented about a real business.
   Each entry: [ticker, short name, name as listed by Nasdaq, sector, themes, description]. */
const LISTED = '2026-12-11';
const REAL = [
  /* Technology: software, internet and hardware */
  ['AAPL','Apple','Apple Inc. - Common Stock','Technology',[],'Designs iPhone, Mac, iPad and wearable devices, and sells services such as the App Store, iCloud and Apple Music.'],
  ['MSFT','Microsoft','Microsoft Corporation - Common Stock','Technology',['AI'],'Makes Windows and Office software, runs the Azure cloud platform, and owns LinkedIn and the Xbox gaming business.'],
  ['ADBE','Adobe','Adobe Inc. - Common Stock','Technology',[],'Sells creative and document software, such as Photoshop and Acrobat, mostly by subscription.'],
  ['CSCO','Cisco','Cisco Systems, Inc. - Common Stock','Technology',[],'Makes networking equipment and software that connect computers, offices and data centers, plus security products.'],
  ['INTU','Intuit','Intuit Inc. - Common Stock','Technology',[],'Makes financial software for people and small businesses, including TurboTax, QuickBooks and Credit Karma.'],
  ['ADSK','Autodesk','Autodesk, Inc. - Common Stock','Technology',[],'Makes design and engineering software used by architects, builders, manufacturers and film studios.'],
  ['PANW','Palo Alto Networks','Palo Alto Networks, Inc. - Common Stock','Technology',[],'Sells cybersecurity products, including network firewalls and cloud security services.'],
  ['CRWD','CrowdStrike','CrowdStrike Holdings, Inc. - Class A Common Stock','Technology',[],'Sells cloud-based cybersecurity software that protects computers and servers from attacks.'],
  ['FTNT','Fortinet','Fortinet, Inc. - Common Stock','Technology',[],'Makes network security hardware and software, such as firewalls, for businesses and governments.'],
  ['DDOG','Datadog','Datadog, Inc. - Class A Common Stock','Technology',[],'Sells cloud software that monitors how applications and servers are performing.'],
  ['ZS','Zscaler','Zscaler, Inc. - Common Stock','Technology',[],'Sells cloud security services that protect internet and application traffic for employees.'],
  ['WDAY','Workday','Workday, Inc. - Class A Common Stock','Technology',[],'Sells cloud software that businesses use for human resources, payroll and finance.'],
  ['TEAM','Atlassian','Atlassian Corporation  - Class A Common Stock','Technology',[],'Makes team collaboration software such as Jira and Confluence.'],
  ['PLTR','Palantir','Palantir Technologies Inc. - Class A Common Stock','Technology',['AI'],'Makes data analysis and AI software used by governments and businesses.'],
  ['SHOP','Shopify','Shopify Inc. - Class A Subordinate Voting Shares','Technology',[],'Provides software that merchants use to run online stores and take payments.'],
  ['SMCI','Super Micro Computer','Super Micro Computer, Inc. - Common Stock','Technology',['AI'],'Builds servers and storage systems, including servers designed for AI workloads.'],
  /* Semiconductors and chip design */
  ['NVDA','NVIDIA','NVIDIA Corporation - Common Stock','Semiconductors',['AI'],'Designs graphics processors and data-center chips widely used for gaming and for training and running AI models.'],
  ['AMD','AMD','Advanced Micro Devices, Inc. - Common Stock','Semiconductors',['AI'],'Designs processors and graphics chips for PCs, game consoles and data centers, including AI accelerators.'],
  ['INTC','Intel','Intel Corporation - Common Stock','Semiconductors',[],'Designs and manufactures processors for PCs and servers, and makes chips for other companies.'],
  ['AVGO','Broadcom','Broadcom Inc. - Common Stock','Semiconductors',['AI'],'Designs chips for networking, wireless and storage, including custom data-center chips, and sells infrastructure software.'],
  ['QCOM','Qualcomm','QUALCOMM Incorporated - Common Stock','Semiconductors',[],'Designs chips and licenses wireless technology used in smartphones, cars and connected devices.'],
  ['TXN','Texas Instruments','Texas Instruments Incorporated - Common Stock','Semiconductors',[],'Makes analog and embedded processing chips used in industrial equipment, cars and electronics.'],
  ['MU','Micron','Micron Technology, Inc. - Common Stock','Semiconductors',['AI'],'Makes memory and storage chips (DRAM and NAND) for computers, phones and data centers.'],
  ['AMAT','Applied Materials','Applied Materials, Inc. - Common Stock','Semiconductors',[],'Makes the equipment that chip factories use to manufacture semiconductors.'],
  ['LRCX','Lam Research','Lam Research Corporation - Common Stock','Semiconductors',[],'Makes etching and deposition equipment used in chip manufacturing.'],
  ['KLAC','KLA','KLA Corporation  - Common Stock','Semiconductors',[],'Makes inspection and measurement equipment that chip factories use to find defects.'],
  ['ADI','Analog Devices','Analog Devices, Inc. - Common Stock','Semiconductors',[],'Makes analog, mixed-signal and power chips used in industrial, automotive and communications equipment.'],
  ['MRVL','Marvell','Marvell Technology, Inc. - Common Stock','Semiconductors',['AI'],'Designs chips for data centers, networking and storage, including custom chips for cloud companies.'],
  ['NXPI','NXP Semiconductors','NXP Semiconductors N.V. - Common Stock','Semiconductors',[],'Makes chips for cars, industrial equipment and secure payments, based in the Netherlands.'],
  ['ASML','ASML','ASML Holding N.V. - New York Registry Shares','Semiconductors',[],'Makes lithography machines that chip factories use to print circuits on silicon, based in the Netherlands.'],
  ['ARM','Arm Holdings','Arm Holdings plc - American Depositary Shares','Semiconductors',['AI'],'Designs processor architectures and licenses them to chip makers; its designs are used in most smartphones.'],
  ['MCHP','Microchip Technology','Microchip Technology Incorporated - Common Stock','Semiconductors',[],'Makes microcontrollers and analog chips used in industrial, automotive and consumer products.'],
  ['ON','onsemi','ON Semiconductor Corporation - Common Stock','Semiconductors',[],'Makes power and sensing chips used in electric vehicles, industrial equipment and cameras.'],
  ['SNPS','Synopsys','Synopsys, Inc. - Common Stock','Semiconductors',[],'Makes software that engineers use to design and test computer chips.'],
  ['CDNS','Cadence Design Systems','Cadence Design Systems, Inc. - Common Stock','Semiconductors',[],'Makes software and hardware that engineers use to design and verify chips and electronic systems.'],
  /* Communication services */
  ['GOOGL','Alphabet','Alphabet Inc. - Class A Common Stock','Communication',['AI'],'Owns Google Search, YouTube, Android and Google Cloud, earning mostly from advertising.'],
  ['META','Meta Platforms','Meta Platforms, Inc. - Class A Common Stock','Communication',['AI'],'Owns Facebook, Instagram, WhatsApp and Messenger, earning mostly from advertising.'],
  ['NFLX','Netflix','Netflix, Inc. - Common Stock','Communication',[],'Runs a subscription streaming service for films and TV series, many of which it produces.'],
  ['CMCSA','Comcast','Comcast Corporation - Class A Common Stock','Communication',[],'Provides cable internet, TV and phone services, and owns NBCUniversal media and theme parks.'],
  ['TMUS','T-Mobile US','T-Mobile US, Inc. - Common Stock','Communication',[],'Provides mobile phone and wireless internet service in the United States.'],
  ['CHTR','Charter Communications','Charter Communications, Inc. - Class A Common Stock','Communication',[],'Provides cable internet, TV and mobile service under the Spectrum brand.'],
  ['TTWO','Take-Two Interactive','Take-Two Interactive Software, Inc. - Common Stock','Communication',[],'Publishes video games through labels such as Rockstar Games and 2K.'],
  /* Consumer */
  ['AMZN','Amazon','Amazon.com, Inc. - Common Stock','Consumer',['AI'],'Runs an online store and marketplace, Prime subscriptions, and the Amazon Web Services cloud platform.'],
  ['TSLA','Tesla','Tesla, Inc.  - Common Stock','Consumer',[],'Makes electric vehicles, batteries for homes and power grids, and solar products.'],
  ['COST','Costco','Costco Wholesale Corporation - Common Stock','Consumer',[],'Runs membership warehouse stores that sell groceries and general goods in bulk.'],
  ['PEP','PepsiCo','PepsiCo, Inc. - Common Stock','Consumer',[],'Makes drinks and snacks, including Pepsi, Gatorade, Lay’s and Quaker.'],
  ['SBUX','Starbucks','Starbucks Corporation - Common Stock','Consumer',[],'Runs coffee shops worldwide and sells packaged coffee in stores.'],
  ['MDLZ','Mondelez','Mondelez International, Inc. - Class A Common Stock','Consumer',[],'Makes snacks such as Oreo cookies, Cadbury chocolate and Ritz crackers.'],
  ['KDP','Keurig Dr Pepper','Keurig Dr Pepper Inc. - Common Stock','Consumer',[],'Makes soft drinks such as Dr Pepper and Canada Dry, and Keurig coffee brewers and pods.'],
  ['MNST','Monster Beverage','Monster Beverage Corporation - Common Stock','Consumer',[],'Makes energy drinks sold under the Monster brand and others.'],
  ['MAR','Marriott','Marriott International - Class A Common Stock','Consumer',[],'Manages and franchises hotels under brands such as Marriott, Sheraton and Ritz-Carlton.'],
  ['BKNG','Booking Holdings','Booking Holdings Inc. - Common Stock','Consumer',[],'Runs online travel sites, including Booking.com, Priceline and Kayak.'],
  ['ABNB','Airbnb','Airbnb, Inc. - Class A Common Stock','Consumer',[],'Runs an online marketplace where people book homes and experiences from hosts.'],
  ['DASH','DoorDash','DoorDash, Inc. - Common Stock','Consumer',[],'Runs an app for ordering food and goods from local restaurants and stores for delivery.'],
  ['LULU','lululemon','lululemon athletica inc. - Common Stock','Consumer',[],'Designs and sells athletic clothing for yoga, running and training.'],
  ['ROST','Ross Stores','Ross Stores, Inc. - Common Stock','Consumer',[],'Runs off-price clothing and home goods stores, including Ross Dress for Less.'],
  ['ORLY','O’Reilly Automotive','O\'Reilly Automotive, Inc. - Common Stock','Consumer',[],'Sells car parts, tools and accessories to drivers and repair shops.'],
  ['MELI','MercadoLibre','MercadoLibre, Inc. - Common Stock','Consumer',[],'Runs online marketplaces and the Mercado Pago payments service in Latin America.'],
  /* Health care */
  ['AMGN','Amgen','Amgen Inc. - Common Stock','Health',[],'Develops and makes biotechnology medicines for conditions such as cancer, osteoporosis and heart disease.'],
  ['GILD','Gilead Sciences','Gilead Sciences, Inc. - Common Stock','Health',[],'Develops medicines for HIV, liver disease, cancer and other conditions.'],
  ['VRTX','Vertex Pharmaceuticals','Vertex Pharmaceuticals Incorporated - Common Stock','Health',[],'Develops medicines for serious diseases, including treatments for cystic fibrosis.'],
  ['REGN','Regeneron','Regeneron Pharmaceuticals, Inc. - Common Stock','Health',[],'Develops antibody medicines for eye disease, allergic conditions, cancer and more.'],
  ['ISRG','Intuitive Surgical','Intuitive Surgical, Inc. - Common Stock','Health',[],'Makes the da Vinci robotic systems that surgeons use for minimally invasive surgery.'],
  ['MRNA','Moderna','Moderna, Inc. - Common Stock','Health',[],'Develops medicines and vaccines based on messenger RNA (mRNA) technology.'],
  ['BIIB','Biogen','Biogen Inc. - Common Stock','Health',[],'Develops medicines for neurological diseases such as multiple sclerosis and Alzheimer’s disease.'],
  ['IDXX','IDEXX Laboratories','IDEXX Laboratories, Inc. - Common Stock','Health',[],'Makes diagnostic tests and equipment for veterinarians, plus water and food testing products.'],
  ['DXCM','DexCom','DexCom, Inc. - Common Stock','Health',[],'Makes continuous glucose monitors that people with diabetes wear to track blood sugar.'],
  ['ILMN','Illumina','Illumina, Inc. - Common Stock','Health',[],'Makes DNA sequencing machines and the materials used to read genetic information.'],
  /* Financials */
  ['PYPL','PayPal','PayPal Holdings, Inc. - Common Stock','Financials',[],'Runs digital payment services, including PayPal and Venmo.'],
  ['COIN','Coinbase','Coinbase Global, Inc. - Class A Common Stock','Financials',[],'Runs a platform for buying, selling and storing cryptocurrencies.'],
  ['HOOD','Robinhood','Robinhood Markets, Inc. - Class A Common Stock','Financials',[],'Runs an app-based brokerage for trading stocks, options and cryptocurrencies.'],
  ['IBKR','Interactive Brokers','Interactive Brokers Group, Inc. - Class A Common Stock','Financials',[],'Runs an electronic brokerage that gives investors access to markets in many countries.'],
  ['NDAQ','Nasdaq, Inc.','Nasdaq, Inc. - Common Stock','Financials',[],'Operates the Nasdaq stock exchange and sells market data, index and financial technology services.'],
  ['CME','CME Group','CME Group Inc. - Class A Common Stock','Financials',[],'Operates futures and options exchanges for interest rates, stock indexes, commodities and currencies.'],
  ['TROW','T. Rowe Price','T. Rowe Price Group, Inc. - Common Stock','Financials',[],'Manages mutual funds and retirement investments for individuals and institutions.'],
  ['HBAN','Huntington Bancshares','Huntington Bancshares Incorporated - Common Stock','Financials',[],'Owns Huntington National Bank, a regional bank serving people and businesses in the US Midwest and beyond.'],
  /* Industrials and business services */
  ['HON','Honeywell','Honeywell International Inc. - Common Stock','Industrial',[],'Makes aerospace systems, building controls, industrial automation and specialty materials.'],
  ['CSX','CSX','CSX Corporation - Common Stock','Industrial',[],'Operates a freight railroad network in the eastern United States.'],
  ['PCAR','PACCAR','PACCAR Inc. - Common Stock','Industrial',[],'Makes heavy trucks under the Kenworth, Peterbilt and DAF brands, and sells parts and financing.'],
  ['ODFL','Old Dominion Freight Line','Old Dominion Freight Line, Inc. - Common Stock','Industrial',[],'Runs a less-than-truckload trucking company that moves shared loads for many customers.'],
  ['FAST','Fastenal','Fastenal Company - Common Stock','Industrial',[],'Distributes fasteners, tools and safety supplies to factories and construction firms.'],
  ['CTAS','Cintas','Cintas Corporation - Common Stock','Industrial',[],'Rents and cleans work uniforms and supplies safety and first-aid products to businesses.'],
  ['ADP','ADP','Automatic Data Processing, Inc. - Common Stock','Industrial',[],'Provides payroll, tax filing and human resources services to employers.'],
  ['PAYX','Paychex','Paychex, Inc. - Common Stock','Industrial',[],'Provides payroll, benefits and human resources services, mostly to small and mid-sized businesses.'],
  ['CPRT','Copart','Copart, Inc. - Common Stock','Industrial',[],'Runs online auctions for used and damaged vehicles, often sold by insurance companies.'],
  ['VRSK','Verisk','Verisk Analytics, Inc. - Common Stock','Industrial',[],'Provides data and analytics that insurance companies use to assess risk.'],
  /* Energy and utilities */
  ['FANG','Diamondback Energy','Diamondback Energy, Inc. - Common Stock','Energy',[],'Produces oil and natural gas, mainly in the Permian Basin of Texas.'],
  ['AEP','American Electric Power','American Electric Power Company, Inc. - Common Stock','Utilities',[],'Generates and delivers electricity to homes and businesses in several US states.'],
  ['XEL','Xcel Energy','Xcel Energy Inc. - Common Stock','Utilities',[],'Supplies electricity and natural gas to customers in several US states.'],
  ['EXC','Exelon','Exelon Corporation - Common Stock','Utilities',[],'Owns regulated utilities that deliver electricity and gas to customers in several US cities.']
];
/* Simulator settings for the real-company sectors: [yearly drift, yearly volatility, beta]. Simulated parameters, not
   estimates of any real company's risk. */
const SIM_SECTOR = {Technology:[0.08,0.36,1.2], Semiconductors:[0.09,0.45,1.4], Communication:[0.07,0.30,1.0], Consumer:[0.06,0.26,0.9],
  Health:[0.06,0.28,0.8], Financials:[0.06,0.28,1.1], Industrial:[0.06,0.24,1.0], Energy:[0.05,0.34,1.0], Utilities:[0.04,0.21,0.5]};
/* Simulator starting prices (2023) chosen so each simulated price on 2026-12-10 equals the ticker's synthetic level.
   Generated by tools/catalog-starts.js; catalog.test.js checks them. */
const START = {"AAPL":172.2126,"MSFT":82.9877,"ADBE":38.7703,"CSCO":117.3374,"INTU":119.2798,"ADSK":122.8631,"PANW":127.5514,"CRWD":116.1217,"FTNT":172.6399,"DDOG":13.4746,"ZS":96.5375,"WDAY":93.1533,"TEAM":26.0572,"PLTR":112.1922,"SHOP":138.9909,"SMCI":86.6842,"NVDA":89.015,"AMD":61.1043,"INTC":67.4386,"AVGO":71.8005,"QCOM":43.2888,"TXN":14.2324,"MU":91.0896,"AMAT":107.7567,"LRCX":166.8768,"KLAC":166.0338,"ADI":40.0221,"MRVL":159.9085,"NXPI":75.3565,"ASML":82.9048,"ARM":111.9387,"MCHP":55.8752,"ON":34.7416,"SNPS":18.9513,"CDNS":82.8951,"GOOGL":116.4019,"META":25.9926,"NFLX":46.5101,"CMCSA":100.0585,"TMUS":39.0295,"CHTR":19.4039,"TTWO":85.3201,"AMZN":19.2957,"TSLA":152.9324,"COST":80.5086,"PEP":17.4331,"SBUX":197.7413,"MDLZ":115.946,"KDP":59.7367,"MNST":167.3054,"MAR":66.3227,"BKNG":134.7699,"ABNB":92.2117,"DASH":41.9609,"LULU":36.2756,"ROST":167.1635,"ORLY":139.0753,"MELI":121.5358,"AMGN":158.6985,"GILD":48.0408,"VRTX":151.3653,"REGN":70.4789,"ISRG":67.5382,"MRNA":244.3181,"BIIB":164.581,"IDXX":101.6464,"DXCM":149.9655,"ILMN":156.3122,"PYPL":199.236,"COIN":14.2648,"HOOD":167.8717,"IBKR":43.6408,"NDAQ":152.1845,"CME":199.8396,"TROW":124.9734,"HBAN":183.9298,"HON":69.9938,"CSX":105.5846,"PCAR":91.4547,"ODFL":46.2752,"FAST":98.4803,"CTAS":16.4887,"ADP":97.072,"PAYX":104.5181,"CPRT":165.1339,"VRSK":95.9688,"FANG":182.6963,"AEP":35.5581,"XEL":146.8903,"EXC":199.0087};
module.exports = {REAL, SIM_SECTOR, LISTED, START};
