// The results of the benchmark of the repository (test/bench-rust), written by a script.
// A time is in nanoseconds, & a size in bytes.

import type { Sizes, Times } from './performance';

export const times: Times = {
  mac: {
    records: {
      small: {
        message: { encode: 23.9, decode: 139.0, read: 40.8 },
        struct: { encode: 18.3, decode: 112.0, read: 16.7 },
        fb: { encode: 71.9, decode: 215.0, read: 134.0 },
        capnp: { encode: 75.7, decode: 206.0, read: 92.7 },
        prost: { encode: 39.6, decode: 206.0, read: 208.0 },
      },
      medium: {
        message: { encode: 2290.0, decode: 11700.0, read: 4350.0 },
        struct: { encode: 1760.0, decode: 8800.0, read: 2690.0 },
        fb: { encode: 6790.0, decode: 21000.0, read: 14100.0 },
        capnp: { encode: 3500.0, decode: 16000.0, read: 7170.0 },
        prost: { encode: 4770.0, decode: 18200.0, read: 19900.0 },
      },
      large: {
        message: { encode: 374000.0, decode: 1480000.0, read: 544000.0 },
        struct: { encode: 296000.0, decode: 1180000.0, read: 372000.0 },
        fb: { encode: 756000.0, decode: 2400000.0, read: 1490000.0 },
        capnp: { encode: 500000.0, decode: 1690000.0, read: 744000.0 },
        prost: { encode: 598000.0, decode: 2000000.0, read: 2140000.0 },
      },
    },
    documents: {
      small: {
        message: { encode: 164.0, decode: 754.0, read: 212.0 },
        struct: { encode: 147.0, decode: 657.0, read: 164.0 },
        fb: { encode: 538.0, decode: 1210.0, read: 758.0 },
        capnp: { encode: 299.0, decode: 1150.0, read: 447.0 },
        prost: { encode: 253.0, decode: 1210.0, read: 1300.0 },
      },
      medium: {
        message: { encode: 417.0, decode: 1940.0, read: 719.0 },
        struct: { encode: 323.0, decode: 1550.0, read: 481.0 },
        fb: { encode: 1580.0, decode: 3360.0, read: 2320.0 },
        capnp: { encode: 652.0, decode: 2760.0, read: 1070.0 },
        prost: { encode: 808.0, decode: 3260.0, read: 3580.0 },
      },
      large: {
        message: { encode: 15700.0, decode: 77600.0, read: 28300.0 },
        struct: { encode: 10400.0, decode: 57500.0, read: 17400.0 },
        fb: { encode: 56200.0, decode: 136000.0, read: 89200.0 },
        capnp: { encode: 27400.0, decode: 88900.0, read: 38100.0 },
        prost: { encode: 29900.0, decode: 106000.0, read: 114000.0 },
      },
    },
    numbers: {
      small: {
        message: { encode: 65.1, decode: 258.0, read: 1950.0 },
        struct: { encode: 60.6, decode: 241.0, read: 1950.0 },
        fb: { encode: 254.0, decode: 186.0, read: 1700.0 },
        capnp: { encode: 330.0, decode: 308.0, read: 1870.0 },
        prost: { encode: 4930.0, decode: 8060.0, read: 9690.0 },
      },
      medium: {
        message: { encode: 7800.0, decode: 21600.0, read: 184000.0 },
        struct: { encode: 7800.0, decode: 21400.0, read: 184000.0 },
        fb: { encode: 23300.0, decode: 25600.0, read: 179000.0 },
        capnp: { encode: 40600.0, decode: 24300.0, read: 181000.0 },
        prost: { encode: 489000.0, decode: 766000.0, read: 945000.0 },
      },
      large: {
        message: { encode: 76200.0, decode: 210000.0, read: 1910000.0 },
        struct: { encode: 76500.0, decode: 209000.0, read: 1860000.0 },
        fb: { encode: 229000.0, decode: 253000.0, read: 1810000.0 },
        capnp: { encode: 329000.0, decode: 249000.0, read: 1770000.0 },
        prost: { encode: 4870000.0, decode: 7950000.0, read: 9730000.0 },
      },
    },
    sparse: {
      small: {
        message: { encode: 15.1, decode: 19.3, read: 18.8 },
        struct: { encode: 7.8, decode: 36.3, read: 51.0 },
        fb: { encode: 27.8, decode: 177.0, read: 173.0 },
        capnp: { encode: 47.0, decode: 44.6, read: 131.0 },
        prost: { encode: 17.9, decode: 25.8, read: 62.6 },
      },
      medium: {
        message: { encode: 16.6, decode: 40.0, read: 37.0 },
        struct: { encode: 7.58, decode: 32.2, read: 54.3 },
        fb: { encode: 36.1, decode: 189.0, read: 222.0 },
        capnp: { encode: 47.5, decode: 43.9, read: 128.0 },
        prost: { encode: 40.0, decode: 59.6, read: 101.0 },
      },
      large: {
        message: { encode: 28.1, decode: 86.3, read: 131.0 },
        struct: { encode: 7.66, decode: 25.0, read: 46.2 },
        fb: { encode: 122.0, decode: 245.0, read: 316.0 },
        capnp: { encode: 52.0, decode: 44.2, read: 129.0 },
        prost: { encode: 167.0, decode: 194.0, read: 276.0 },
      },
    },
    high: {
      small: { message: { encode: 13.8, decode: 21.0, read: 40.4 }, prost: { encode: 18.3, decode: 26.4, read: 60.6 } },
      medium: {
        message: { encode: 16.8, decode: 43.3, read: 80.7 },
        prost: { encode: 41.4, decode: 60.9, read: 100.0 },
      },
      large: {
        message: { encode: 28.8, decode: 106.0, read: 133.0 },
        prost: { encode: 173.0, decode: 204.0, read: 274.0 },
      },
    },
  },
  arm: {
    records: {
      small: {
        message: { encode: 24.8, decode: 151.0, read: 57.8 },
        struct: { encode: 12.2, decode: 94.0, read: 23.9 },
        fb: { encode: 104.0, decode: 270.0, read: 200.0 },
        capnp: { encode: 103.0, decode: 223.0, read: 127.0 },
        prost: { encode: 56.5, decode: 175.0, read: 179.0 },
      },
      medium: {
        message: { encode: 2060.0, decode: 16500.0, read: 4500.0 },
        struct: { encode: 1060.0, decode: 13000.0, read: 2600.0 },
        fb: { encode: 8720.0, decode: 29300.0, read: 18500.0 },
        capnp: { encode: 3820.0, decode: 22900.0, read: 8500.0 },
        prost: { encode: 5290.0, decode: 19300.0, read: 20500.0 },
      },
      large: {
        message: { encode: 230000.0, decode: 1900000.0, read: 623000.0 },
        struct: { encode: 141000.0, decode: 1520000.0, read: 377000.0 },
        fb: { encode: 918000.0, decode: 3050000.0, read: 1890000.0 },
        capnp: { encode: 426000.0, decode: 2360000.0, read: 875000.0 },
        prost: { encode: 551000.0, decode: 2550000.0, read: 2660000.0 },
      },
    },
    documents: {
      small: {
        message: { encode: 131.0, decode: 886.0, read: 268.0 },
        struct: { encode: 98.1, decode: 730.0, read: 173.0 },
        fb: { encode: 759.0, decode: 1570.0, read: 1100.0 },
        capnp: { encode: 344.0, decode: 1310.0, read: 587.0 },
        prost: { encode: 271.0, decode: 1240.0, read: 1320.0 },
      },
      medium: {
        message: { encode: 349.0, decode: 2880.0, read: 793.0 },
        struct: { encode: 200.0, decode: 2230.0, read: 493.0 },
        fb: { encode: 2270.0, decode: 5110.0, read: 3350.0 },
        capnp: { encode: 757.0, decode: 3450.0, read: 1390.0 },
        prost: { encode: 831.0, decode: 3600.0, read: 3780.0 },
      },
      large: {
        message: { encode: 14100.0, decode: 97700.0, read: 30000.0 },
        struct: { encode: 7410.0, decode: 73300.0, read: 16800.0 },
        fb: { encode: 77400.0, decode: 183000.0, read: 125000.0 },
        capnp: { encode: 21600.0, decode: 115000.0, read: 46000.0 },
        prost: { encode: 30300.0, decode: 132000.0, read: 140000.0 },
      },
    },
    numbers: {
      small: {
        message: { encode: 65.2, decode: 380.0, read: 1360.0 },
        struct: { encode: 62.6, decode: 360.0, read: 1350.0 },
        fb: { encode: 364.0, decode: 283.0, read: 1110.0 },
        capnp: { encode: 405.0, decode: 397.0, read: 1150.0 },
        prost: { encode: 5080.0, decode: 7430.0, read: 8610.0 },
      },
      medium: {
        message: { encode: 10100.0, decode: 35700.0, read: 136000.0 },
        struct: { encode: 11000.0, decode: 35700.0, read: 136000.0 },
        fb: { encode: 37600.0, decode: 29600.0, read: 109000.0 },
        capnp: { encode: 35100.0, decode: 30800.0, read: 111000.0 },
        prost: { encode: 516000.0, decode: 747000.0, read: 870000.0 },
      },
      large: {
        message: { encode: 143000.0, decode: 411000.0, read: 1360000.0 },
        struct: { encode: 143000.0, decode: 411000.0, read: 1360000.0 },
        fb: { encode: 452000.0, decode: 467000.0, read: 1090000.0 },
        capnp: { encode: 449000.0, decode: 298000.0, read: 1110000.0 },
        prost: { encode: 5140000.0, decode: 7330000.0, read: 8530000.0 },
      },
    },
    sparse: {
      small: {
        message: { encode: 22.5, decode: 29.1, read: 25.2 },
        struct: { encode: 11.1, decode: 44.1, read: 41.7 },
        fb: { encode: 39.0, decode: 229.0, read: 237.0 },
        capnp: { encode: 65.9, decode: 58.2, read: 125.0 },
        prost: { encode: 24.4, decode: 35.6, read: 67.0 },
      },
      medium: {
        message: { encode: 25.1, decode: 51.6, read: 53.6 },
        struct: { encode: 11.1, decode: 41.0, read: 46.0 },
        fb: { encode: 59.2, decode: 285.0, read: 291.0 },
        capnp: { encode: 68.2, decode: 58.0, read: 126.0 },
        prost: { encode: 57.8, decode: 70.1, read: 109.0 },
      },
      large: {
        message: { encode: 36.4, decode: 132.0, read: 130.0 },
        struct: { encode: 11.3, decode: 31.7, read: 62.8 },
        fb: { encode: 156.0, decode: 515.0, read: 541.0 },
        capnp: { encode: 72.6, decode: 65.7, read: 134.0 },
        prost: { encode: 204.0, decode: 214.0, read: 280.0 },
      },
    },
    high: {
      small: { message: { encode: 21.8, decode: 31.1, read: 56.8 }, prost: { encode: 25.1, decode: 35.8, read: 67.2 } },
      medium: {
        message: { encode: 26.4, decode: 52.1, read: 127.0 },
        prost: { encode: 62.3, decode: 72.7, read: 111.0 },
      },
      large: {
        message: { encode: 44.3, decode: 143.0, read: 134.0 },
        prost: { encode: 224.0, decode: 221.0, read: 285.0 },
      },
    },
  },
  intel: {
    records: {
      small: {
        message: { encode: 35.4, decode: 215.0, read: 98.4 },
        struct: { encode: 17.8, decode: 126.0, read: 37.7 },
        fb: { encode: 142.0, decode: 341.0, read: 252.0 },
        capnp: { encode: 136.0, decode: 309.0, read: 201.0 },
        prost: { encode: 68.0, decode: 244.0, read: 251.0 },
      },
      medium: {
        message: { encode: 2630.0, decode: 28600.0, read: 9700.0 },
        struct: { encode: 1430.0, decode: 21000.0, read: 4840.0 },
        fb: { encode: 11400.0, decode: 39700.0, read: 22400.0 },
        capnp: { encode: 6300.0, decode: 33200.0, read: 15000.0 },
        prost: { encode: 6540.0, decode: 28300.0, read: 30700.0 },
      },
      large: {
        message: { encode: 358000.0, decode: 3160000.0, read: 1180000.0 },
        struct: { encode: 249000.0, decode: 2470000.0, read: 735000.0 },
        fb: { encode: 1260000.0, decode: 4140000.0, read: 2370000.0 },
        capnp: { encode: 923000.0, decode: 3420000.0, read: 1520000.0 },
        prost: { encode: 700000.0, decode: 3770000.0, read: 3920000.0 },
      },
    },
    documents: {
      small: {
        message: { encode: 230.0, decode: 1250.0, read: 405.0 },
        struct: { encode: 173.0, decode: 1010.0, read: 237.0 },
        fb: { encode: 1050.0, decode: 2020.0, read: 1380.0 },
        capnp: { encode: 521.0, decode: 1850.0, read: 981.0 },
        prost: { encode: 360.0, decode: 1700.0, read: 1790.0 },
      },
      medium: {
        message: { encode: 524.0, decode: 4010.0, read: 1220.0 },
        struct: { encode: 302.0, decode: 3280.0, read: 721.0 },
        fb: { encode: 2990.0, decode: 6550.0, read: 4010.0 },
        capnp: { encode: 1060.0, decode: 4910.0, read: 2260.0 },
        prost: { encode: 1060.0, decode: 4600.0, read: 4970.0 },
      },
      large: {
        message: { encode: 18600.0, decode: 151000.0, read: 54900.0 },
        struct: { encode: 10000.0, decode: 119000.0, read: 25600.0 },
        fb: { encode: 107000.0, decode: 242000.0, read: 155000.0 },
        capnp: { encode: 37400.0, decode: 173000.0, read: 78000.0 },
        prost: { encode: 42300.0, decode: 193000.0, read: 205000.0 },
      },
    },
    numbers: {
      small: {
        message: { encode: 60.9, decode: 389.0, read: 2120.0 },
        struct: { encode: 57.7, decode: 376.0, read: 2040.0 },
        fb: { encode: 409.0, decode: 357.0, read: 1820.0 },
        capnp: { encode: 549.0, decode: 771.0, read: 1860.0 },
        prost: { encode: 7520.0, decode: 10700.0, read: 12600.0 },
      },
      medium: {
        message: { encode: 18400.0, decode: 46700.0, read: 210000.0 },
        struct: { encode: 15900.0, decode: 43400.0, read: 204000.0 },
        fb: { encode: 54600.0, decode: 38400.0, read: 179000.0 },
        capnp: { encode: 72300.0, decode: 63500.0, read: 179000.0 },
        prost: { encode: 755000.0, decode: 1080000.0, read: 1260000.0 },
      },
      large: {
        message: { encode: 842000.0, decode: 1140000.0, read: 2120000.0 },
        struct: { encode: 857000.0, decode: 1140000.0, read: 2080000.0 },
        fb: { encode: 777000.0, decode: 460000.0, read: 1800000.0 },
        capnp: { encode: 1560000.0, decode: 678000.0, read: 1800000.0 },
        prost: { encode: 7780000.0, decode: 11300000.0, read: 13300000.0 },
      },
    },
    sparse: {
      small: {
        message: { encode: 30.8, decode: 43.8, read: 40.9 },
        struct: { encode: 23.6, decode: 75.6, read: 67.3 },
        fb: { encode: 48.3, decode: 302.0, read: 284.0 },
        capnp: { encode: 81.2, decode: 122.0, read: 153.0 },
        prost: { encode: 37.8, decode: 50.3, read: 72.4 },
      },
      medium: {
        message: { encode: 35.4, decode: 79.3, read: 74.7 },
        struct: { encode: 23.4, decode: 70.4, read: 71.2 },
        fb: { encode: 80.9, decode: 357.0, read: 343.0 },
        capnp: { encode: 81.3, decode: 125.0, read: 167.0 },
        prost: { encode: 77.5, decode: 105.0, read: 143.0 },
      },
      large: {
        message: { encode: 48.2, decode: 210.0, read: 197.0 },
        struct: { encode: 29.9, decode: 55.8, read: 81.2 },
        fb: { encode: 215.0, decode: 497.0, read: 504.0 },
        capnp: { encode: 108.0, decode: 149.0, read: 234.0 },
        prost: { encode: 240.0, decode: 345.0, read: 429.0 },
      },
    },
    high: {
      small: { message: { encode: 29.4, decode: 43.1, read: 77.7 }, prost: { encode: 38.9, decode: 49.3, read: 73.3 } },
      medium: {
        message: { encode: 35.2, decode: 87.2, read: 155.0 },
        prost: { encode: 81.5, decode: 107.0, read: 147.0 },
      },
      large: {
        message: { encode: 76.8, decode: 231.0, read: 251.0 },
        prost: { encode: 252.0, decode: 350.0, read: 430.0 },
      },
    },
  },
  amd: {
    records: {
      small: {
        message: { encode: 12.8, decode: 97.9, read: 40.5 },
        struct: { encode: 7.55, decode: 53.1, read: 15.1 },
        fb: { encode: 65.0, decode: 181.0, read: 145.0 },
        capnp: { encode: 70.5, decode: 125.0, read: 77.2 },
        prost: { encode: 28.0, decode: 115.0, read: 116.0 },
      },
      medium: {
        message: { encode: 983.0, decode: 11500.0, read: 3390.0 },
        struct: { encode: 626.0, decode: 8790.0, read: 2420.0 },
        fb: { encode: 5650.0, decode: 20600.0, read: 13000.0 },
        capnp: { encode: 2410.0, decode: 13800.0, read: 5390.0 },
        prost: { encode: 2810.0, decode: 11900.0, read: 13200.0 },
      },
      large: {
        message: { encode: 153000.0, decode: 1330000.0, read: 511000.0 },
        struct: { encode: 108000.0, decode: 1070000.0, read: 369000.0 },
        fb: { encode: 598000.0, decode: 2110000.0, read: 1350000.0 },
        capnp: { encode: 289000.0, decode: 1440000.0, read: 656000.0 },
        prost: { encode: 319000.0, decode: 1660000.0, read: 1790000.0 },
      },
    },
    documents: {
      small: {
        message: { encode: 83.8, decode: 550.0, read: 167.0 },
        struct: { encode: 69.5, decode: 389.0, read: 118.0 },
        fb: { encode: 597.0, decode: 995.0, read: 778.0 },
        capnp: { encode: 236.0, decode: 721.0, read: 339.0 },
        prost: { encode: 189.0, decode: 712.0, read: 762.0 },
      },
      medium: {
        message: { encode: 197.0, decode: 1840.0, read: 527.0 },
        struct: { encode: 152.0, decode: 1350.0, read: 362.0 },
        fb: { encode: 1770.0, decode: 3430.0, read: 2360.0 },
        capnp: { encode: 460.0, decode: 1950.0, read: 773.0 },
        prost: { encode: 540.0, decode: 2090.0, read: 2330.0 },
      },
      large: {
        message: { encode: 7590.0, decode: 59500.0, read: 19200.0 },
        struct: { encode: 4300.0, decode: 44100.0, read: 12900.0 },
        fb: { encode: 61000.0, decode: 131000.0, read: 94000.0 },
        capnp: { encode: 13900.0, decode: 70300.0, read: 31600.0 },
        prost: { encode: 17100.0, decode: 86900.0, read: 95400.0 },
      },
    },
    numbers: {
      small: {
        message: { encode: 32.4, decode: 190.0, read: 1490.0 },
        struct: { encode: 30.8, decode: 177.0, read: 1480.0 },
        fb: { encode: 191.0, decode: 158.0, read: 1380.0 },
        capnp: { encode: 276.0, decode: 273.0, read: 1390.0 },
        prost: { encode: 2990.0, decode: 5170.0, read: 6480.0 },
      },
      medium: {
        message: { encode: 4090.0, decode: 17200.0, read: 149000.0 },
        struct: { encode: 4070.0, decode: 16100.0, read: 149000.0 },
        fb: { encode: 17500.0, decode: 11900.0, read: 136000.0 },
        capnp: { encode: 22000.0, decode: 21000.0, read: 136000.0 },
        prost: { encode: 299000.0, decode: 494000.0, read: 623000.0 },
      },
      large: {
        message: { encode: 71200.0, decode: 210000.0, read: 1500000.0 },
        struct: { encode: 70800.0, decode: 208000.0, read: 1480000.0 },
        fb: { encode: 184000.0, decode: 121000.0, read: 1360000.0 },
        capnp: { encode: 264000.0, decode: 211000.0, read: 1360000.0 },
        prost: { encode: 3000000.0, decode: 4860000.0, read: 6190000.0 },
      },
    },
    sparse: {
      small: {
        message: { encode: 11.9, decode: 26.1, read: 20.5 },
        struct: { encode: 9.69, decode: 26.2, read: 27.8 },
        fb: { encode: 19.5, decode: 214.0, read: 221.0 },
        capnp: { encode: 42.6, decode: 51.6, read: 76.7 },
        prost: { encode: 14.7, decode: 20.4, read: 43.7 },
      },
      medium: {
        message: { encode: 13.3, decode: 34.5, read: 40.2 },
        struct: { encode: 9.68, decode: 24.6, read: 31.0 },
        fb: { encode: 34.4, decode: 246.0, read: 259.0 },
        capnp: { encode: 42.5, decode: 51.7, read: 84.5 },
        prost: { encode: 30.0, decode: 41.3, read: 72.1 },
      },
      large: {
        message: { encode: 21.1, decode: 84.5, read: 104.0 },
        struct: { encode: 10.6, decode: 20.9, read: 57.6 },
        fb: { encode: 108.0, decode: 318.0, read: 359.0 },
        capnp: { encode: 45.0, decode: 50.7, read: 119.0 },
        prost: { encode: 148.0, decode: 139.0, read: 203.0 },
      },
    },
    high: {
      small: { message: { encode: 11.9, decode: 25.9, read: 33.4 }, prost: { encode: 15.2, decode: 20.4, read: 43.5 } },
      medium: {
        message: { encode: 14.1, decode: 35.7, read: 67.1 },
        prost: { encode: 29.9, decode: 43.7, read: 74.4 },
      },
      large: {
        message: { encode: 22.6, decode: 78.3, read: 107.0 },
        prost: { encode: 150.0, decode: 148.0, read: 211.0 },
      },
    },
  },
  'intel-v3': {
    records: {
      small: {
        message: { encode: 34.7, decode: 189.0, read: 77.7 },
        struct: { encode: 17.7, decode: 125.0, read: 36.0 },
        fb: { encode: 146.0, decode: 343.0, read: 259.0 },
        capnp: { encode: 138.0, decode: 306.0, read: 187.0 },
        prost: { encode: 67.4, decode: 248.0, read: 257.0 },
      },
      medium: {
        message: { encode: 2580.0, decode: 25800.0, read: 6990.0 },
        struct: { encode: 1490.0, decode: 20800.0, read: 4740.0 },
        fb: { encode: 11900.0, decode: 40400.0, read: 22800.0 },
        capnp: { encode: 6260.0, decode: 32600.0, read: 13100.0 },
        prost: { encode: 6620.0, decode: 28800.0, read: 30500.0 },
      },
      large: {
        message: { encode: 351000.0, decode: 2920000.0, read: 974000.0 },
        struct: { encode: 243000.0, decode: 2450000.0, read: 730000.0 },
        fb: { encode: 1300000.0, decode: 4160000.0, read: 2430000.0 },
        capnp: { encode: 925000.0, decode: 3370000.0, read: 1350000.0 },
        prost: { encode: 711000.0, decode: 3780000.0, read: 4010000.0 },
      },
    },
    documents: {
      small: {
        message: { encode: 227.0, decode: 1230.0, read: 377.0 },
        struct: { encode: 164.0, decode: 1010.0, read: 230.0 },
        fb: { encode: 1060.0, decode: 2050.0, read: 1390.0 },
        capnp: { encode: 501.0, decode: 1810.0, read: 897.0 },
        prost: { encode: 370.0, decode: 1750.0, read: 1850.0 },
      },
      medium: {
        message: { encode: 527.0, decode: 4050.0, read: 1210.0 },
        struct: { encode: 301.0, decode: 3270.0, read: 715.0 },
        fb: { encode: 3070.0, decode: 6810.0, read: 4160.0 },
        capnp: { encode: 1030.0, decode: 4850.0, read: 2100.0 },
        prost: { encode: 1080.0, decode: 5260.0, read: 5550.0 },
      },
      large: {
        message: { encode: 18900.0, decode: 155000.0, read: 52300.0 },
        struct: { encode: 9680.0, decode: 117000.0, read: 25500.0 },
        fb: { encode: 109000.0, decode: 245000.0, read: 156000.0 },
        capnp: { encode: 37100.0, decode: 171000.0, read: 73000.0 },
        prost: { encode: 42600.0, decode: 193000.0, read: 204000.0 },
      },
    },
    numbers: {
      small: {
        message: { encode: 61.8, decode: 398.0, read: 2070.0 },
        struct: { encode: 59.5, decode: 376.0, read: 2060.0 },
        fb: { encode: 374.0, decode: 371.0, read: 1850.0 },
        capnp: { encode: 539.0, decode: 680.0, read: 1860.0 },
        prost: { encode: 7530.0, decode: 12300.0, read: 14100.0 },
      },
      medium: {
        message: { encode: 18000.0, decode: 47000.0, read: 205000.0 },
        struct: { encode: 16600.0, decode: 45500.0, read: 205000.0 },
        fb: { encode: 54500.0, decode: 38200.0, read: 179000.0 },
        capnp: { encode: 71900.0, decode: 59200.0, read: 179000.0 },
        prost: { encode: 759000.0, decode: 1240000.0, read: 1450000.0 },
      },
      large: {
        message: { encode: 839000.0, decode: 1150000.0, read: 2090000.0 },
        struct: { encode: 853000.0, decode: 1140000.0, read: 2090000.0 },
        fb: { encode: 773000.0, decode: 459000.0, read: 1790000.0 },
        capnp: { encode: 1540000.0, decode: 649000.0, read: 1790000.0 },
        prost: { encode: 7810000.0, decode: 13000000.0, read: 14900000.0 },
      },
    },
    sparse: {
      small: {
        message: { encode: 30.8, decode: 42.1, read: 33.3 },
        struct: { encode: 21.9, decode: 75.0, read: 67.0 },
        fb: { encode: 46.8, decode: 319.0, read: 304.0 },
        capnp: { encode: 82.6, decode: 122.0, read: 154.0 },
        prost: { encode: 40.3, decode: 49.5, read: 72.3 },
      },
      medium: {
        message: { encode: 35.9, decode: 78.2, read: 69.2 },
        struct: { encode: 22.0, decode: 67.2, read: 71.4 },
        fb: { encode: 72.5, decode: 374.0, read: 360.0 },
        capnp: { encode: 82.2, decode: 122.0, read: 165.0 },
        prost: { encode: 82.1, decode: 100.0, read: 138.0 },
      },
      large: {
        message: { encode: 48.9, decode: 182.0, read: 187.0 },
        struct: { encode: 22.0, decode: 56.0, read: 82.0 },
        fb: { encode: 200.0, decode: 492.0, read: 501.0 },
        capnp: { encode: 107.0, decode: 147.0, read: 232.0 },
        prost: { encode: 247.0, decode: 319.0, read: 397.0 },
      },
    },
    high: {
      small: { message: { encode: 30.0, decode: 42.2, read: 73.6 }, prost: { encode: 39.8, decode: 49.2, read: 72.8 } },
      medium: {
        message: { encode: 37.8, decode: 74.8, read: 147.0 },
        prost: { encode: 83.6, decode: 102.0, read: 145.0 },
      },
      large: {
        message: { encode: 84.3, decode: 208.0, read: 199.0 },
        prost: { encode: 260.0, decode: 333.0, read: 412.0 },
      },
    },
  },
  'amd-v3': {
    records: {
      small: {
        message: { encode: 13.1, decode: 85.5, read: 32.0 },
        struct: { encode: 7.47, decode: 53.3, read: 15.0 },
        fb: { encode: 64.3, decode: 192.0, read: 156.0 },
        capnp: { encode: 71.9, decode: 126.0, read: 82.4 },
        prost: { encode: 28.5, decode: 114.0, read: 117.0 },
      },
      medium: {
        message: { encode: 981.0, decode: 10500.0, read: 3220.0 },
        struct: { encode: 620.0, decode: 8700.0, read: 2420.0 },
        fb: { encode: 5570.0, decode: 20600.0, read: 13100.0 },
        capnp: { encode: 2560.0, decode: 13900.0, read: 5700.0 },
        prost: { encode: 2850.0, decode: 12700.0, read: 13600.0 },
      },
      large: {
        message: { encode: 152000.0, decode: 1250000.0, read: 491000.0 },
        struct: { encode: 107000.0, decode: 1070000.0, read: 370000.0 },
        fb: { encode: 588000.0, decode: 2120000.0, read: 1350000.0 },
        capnp: { encode: 297000.0, decode: 1440000.0, read: 680000.0 },
        prost: { encode: 323000.0, decode: 1680000.0, read: 1790000.0 },
      },
    },
    documents: {
      small: {
        message: { encode: 83.2, decode: 496.0, read: 151.0 },
        struct: { encode: 68.1, decode: 388.0, read: 119.0 },
        fb: { encode: 598.0, decode: 1030.0, read: 819.0 },
        capnp: { encode: 240.0, decode: 711.0, read: 363.0 },
        prost: { encode: 239.0, decode: 668.0, read: 740.0 },
      },
      medium: {
        message: { encode: 199.0, decode: 1730.0, read: 489.0 },
        struct: { encode: 141.0, decode: 1370.0, read: 363.0 },
        fb: { encode: 1780.0, decode: 3570.0, read: 2490.0 },
        capnp: { encode: 478.0, decode: 1930.0, read: 810.0 },
        prost: { encode: 585.0, decode: 2140.0, read: 2370.0 },
      },
      large: {
        message: { encode: 7670.0, decode: 57000.0, read: 17900.0 },
        struct: { encode: 4000.0, decode: 43900.0, read: 12900.0 },
        fb: { encode: 61000.0, decode: 137000.0, read: 100000.0 },
        capnp: { encode: 14300.0, decode: 71300.0, read: 32300.0 },
        prost: { encode: 17800.0, decode: 87600.0, read: 95600.0 },
      },
    },
    numbers: {
      small: {
        message: { encode: 32.6, decode: 178.0, read: 1460.0 },
        struct: { encode: 30.7, decode: 172.0, read: 1450.0 },
        fb: { encode: 178.0, decode: 136.0, read: 1390.0 },
        capnp: { encode: 270.0, decode: 274.0, read: 1390.0 },
        prost: { encode: 2890.0, decode: 5220.0, read: 6530.0 },
      },
      medium: {
        message: { encode: 3840.0, decode: 15700.0, read: 148000.0 },
        struct: { encode: 3850.0, decode: 15700.0, read: 148000.0 },
        fb: { encode: 16300.0, decode: 8800.0, read: 136000.0 },
        capnp: { encode: 22000.0, decode: 21000.0, read: 136000.0 },
        prost: { encode: 289000.0, decode: 483000.0, read: 612000.0 },
      },
      large: {
        message: { encode: 71300.0, decode: 192000.0, read: 1480000.0 },
        struct: { encode: 71600.0, decode: 194000.0, read: 1480000.0 },
        fb: { encode: 172000.0, decode: 93300.0, read: 1360000.0 },
        capnp: { encode: 266000.0, decode: 211000.0, read: 1360000.0 },
        prost: { encode: 2890000.0, decode: 4660000.0, read: 5910000.0 },
      },
    },
    sparse: {
      small: {
        message: { encode: 11.9, decode: 25.3, read: 17.3 },
        struct: { encode: 7.05, decode: 26.5, read: 27.7 },
        fb: { encode: 19.0, decode: 217.0, read: 222.0 },
        capnp: { encode: 41.6, decode: 52.0, read: 76.8 },
        prost: { encode: 14.4, decode: 19.8, read: 42.6 },
      },
      medium: {
        message: { encode: 13.3, decode: 32.3, read: 33.9 },
        struct: { encode: 7.04, decode: 24.5, read: 30.7 },
        fb: { encode: 34.2, decode: 244.0, read: 257.0 },
        capnp: { encode: 41.3, decode: 52.1, read: 84.9 },
        prost: { encode: 28.8, decode: 37.9, read: 68.7 },
      },
      large: {
        message: { encode: 21.1, decode: 71.0, read: 99.1 },
        struct: { encode: 7.04, decode: 21.3, read: 52.1 },
        fb: { encode: 104.0, decode: 307.0, read: 350.0 },
        capnp: { encode: 44.1, decode: 50.9, read: 120.0 },
        prost: { encode: 159.0, decode: 124.0, read: 186.0 },
      },
    },
    high: {
      small: { message: { encode: 12.0, decode: 25.1, read: 29.8 }, prost: { encode: 15.0, decode: 19.9, read: 42.6 } },
      medium: {
        message: { encode: 14.0, decode: 34.4, read: 61.4 },
        prost: { encode: 29.9, decode: 39.4, read: 69.6 },
      },
      large: {
        message: { encode: 22.6, decode: 75.4, read: 99.0 },
        prost: { encode: 138.0, decode: 141.0, read: 202.0 },
      },
    },
  },
};

export const sizes: Sizes = {
  records: {
    small: {
      message: { none: 169, lz4: 162 },
      struct: { none: 137, lz4: 139 },
      fb: { none: 224, lz4: 214 },
      capnp: { none: 200, lz4: 193 },
      prost: { none: 132, lz4: 134 },
    },
    medium: {
      message: { none: 16213, lz4: 5105 },
      struct: { none: 14003, lz4: 4921 },
      fb: { none: 17712, lz4: 6221 },
      capnp: { none: 17088, lz4: 6507 },
      prost: { none: 13470, lz4: 4474 },
    },
    large: {
      message: { none: 1542146, lz4: 441321 },
      struct: { none: 1322136, lz4: 421117 },
      fb: { none: 1693128, lz4: 531939 },
      capnp: { none: 1630864, lz4: 557344 },
      prost: { none: 1267334, lz4: 391822 },
    },
  },
  documents: {
    small: {
      message: { none: 528, lz4: 490 },
      struct: { none: 448, lz4: 438 },
      fb: { none: 824, lz4: 687 },
      capnp: { none: 768, lz4: 653 },
      prost: { none: 400, lz4: 400 },
    },
    medium: {
      message: { none: 2106, lz4: 1341 },
      struct: { none: 1731, lz4: 1152 },
      fb: { none: 2520, lz4: 1651 },
      capnp: { none: 2528, lz4: 1589 },
      prost: { none: 1442, lz4: 1011 },
    },
    large: {
      message: { none: 82789, lz4: 37795 },
      struct: { none: 67058, lz4: 33930 },
      fb: { none: 86208, lz4: 43415 },
      capnp: { none: 92808, lz4: 40982 },
      prost: { none: 54367, lz4: 28620 },
    },
  },
  numbers: {
    small: {
      message: { none: 4810, lz4: 4827 },
      struct: { none: 4800, lz4: 4820 },
      fb: { none: 4824, lz4: 4843 },
      capnp: { none: 4832, lz4: 4850 },
      prost: { none: 7000, lz4: 6408 },
    },
    medium: {
      message: { none: 480010, lz4: 481891 },
      struct: { none: 480000, lz4: 481884 },
      fb: { none: 480024, lz4: 481906 },
      capnp: { none: 480032, lz4: 481914 },
      prost: { none: 700000, lz4: 667836 },
    },
    large: {
      message: { none: 4800010, lz4: 4818832 },
      struct: { none: 4800000, lz4: 4818825 },
      fb: { none: 4800024, lz4: 4818847 },
      capnp: { none: 4800032, lz4: 4818855 },
      prost: { none: 6999990, lz4: 6677930 },
    },
  },
  sparse: {
    small: {
      message: { none: 22, lz4: 21 },
      struct: { none: 132, lz4: 33 },
      fb: { none: 60, lz4: 34 },
      capnp: { none: 208, lz4: 56 },
      prost: { none: 11, lz4: 12 },
    },
    medium: {
      message: { none: 70, lz4: 72 },
      struct: { none: 132, lz4: 67 },
      fb: { none: 108, lz4: 88 },
      capnp: { none: 208, lz4: 103 },
      prost: { none: 42, lz4: 44 },
    },
    large: {
      message: { none: 262, lz4: 264 },
      struct: { none: 132, lz4: 134 },
      fb: { none: 204, lz4: 206 },
      capnp: { none: 208, lz4: 180 },
      prost: { none: 175, lz4: 177 },
    },
  },
  high: {
    small: { message: { none: 26, lz4: 23 }, prost: { none: 12, lz4: 13 } },
    medium: { message: { none: 86, lz4: 83 }, prost: { none: 47, lz4: 49 } },
    large: { message: { none: 326, lz4: 324 }, prost: { none: 190, lz4: 192 } },
  },
};
