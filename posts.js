// LinkedIn posts, made by linkedin_posts.py from the LinkedIn data export. Newest first.
window.POSTS = {
 "featured": {
  "d": "2026-12-19",
  "n": "",
  "t": "200 Labs Completed!",
  "s": "Today I finished my 200th networking lab. It started with one simple lab, and it turned into a habit of building, breaking, troubleshooting and documenting.",
  "l": [
   "Configuration is easy, troubleshooting teaches the real lessons",
   "Verifying every stage matters more than just getting it working",
   "Documenting your work makes you think like an engineer",
   "Consistency beats motivation"
  ],
  "g": []
 },
 "posts": [
  {
   "d": "2026-12-13",
   "n": "",
   "t": "Switching Series: VRRP — the open-standard gateway failover",
   "s": "After HSRP, I built the same idea with VRRP, the IETF standard that works across vendors.",
   "l": [
    "Hosts keep the same gateway. The virtual IP and virtual MAC move to the surviving router.",
    "The OSPF neighbor between R2 and R3 only went down when its dead timer expired, much later than VRRP reacted.",
    "VRRP preempt is on by default, unlike HSRP.",
    "Virtual MAC format is 0000.5e00.01xx, where xx is the group number."
   ],
   "g": [
    "VRRP",
    "FHRP",
    "HighAvailability"
   ]
  },
  {
   "d": "2026-12-13",
   "n": "",
   "t": "Switching Series: HSRP — What happens when your default gateway dies?",
   "s": "If a user's default gateway fails, they lose the network, even when a second router is sitting right there. This lab fixes that with HSRP.",
   "l": [
    "Clients never change their gateway. The virtual IP and virtual MAC move to the surviving router.",
    "Highest priority wins the Active role.",
    "Without preempt, a recovered router stays Standby.",
    "HSRP v2 uses its own virtual MAC format (0000.0C9F.Fxxx)."
   ],
   "g": [
    "HSRP",
    "FHRP",
    "HighAvailability"
   ]
  },
  {
   "d": "2026-12-12",
   "n": "Lab 201",
   "t": "Switching Series: EtherChannel Load Balancing",
   "s": "In my last labs I built EtherChannels with LACP, PAgP and Layer 3. Today I went one level deeper and asked: how does traffic actually get shared across the bundled links?",
   "l": [
    "EtherChannel balances per flow, not per packet. One flow always stays on one link.",
    "The method is a global setting on the switch, not per port-channel.",
    "Each switch hashes only its own outgoing traffic, so both ends can use different methods.",
    "Fewer unique MACs or IPs means a less even spread, so choosing the right hash matters."
   ],
   "g": [
    "EtherChannel",
    "LACP",
    "LoadBalancing"
   ]
  },
  {
   "d": "2026-12-12",
   "n": "Lab 200",
   "t": "What if the port-channel is not a trunk, but a router link?",
   "s": "In my last two labs, the bundle was a Layer 2 trunk. This time I made it a routed interface.",
   "l": [
    "Build order: no switchport first, then channel-group, then the IP on the port-channel",
    "L3 and RU are the labels that show it is a routed bundle",
    "A routed bundle carries no VLANs and no trunk",
    "OSPF treats the 4 cables as one link"
   ],
   "g": [
    "EtherChannel",
    "Layer3",
    "LACP"
   ]
  },
  {
   "d": "2026-12-10",
   "n": "Lab 199",
   "t": "Same 4 cables. Same port-channel. A different protocol.",
   "s": "Lab 9 of my switching series is done: EtherChannel with PAgP.",
   "l": [
    "PAgP is Cisco proprietary, LACP is the open standard",
    "desirable + auto forms a bundle",
    "auto + auto never forms, because both sides wait",
    "For multi-vendor links, use LACP"
   ],
   "g": [
    "EtherChannel",
    "PAgP",
    "LACP"
   ]
  },
  {
   "d": "2026-12-10",
   "n": "Lab 198",
   "t": "4 cables between two switches. Why not use all of them?",
   "s": "Lab 8 of my switching series is done: EtherChannel with LACP.",
   "l": [
    "EtherChannel turns several links into one logical link, so STP blocks nothing",
    "LACP is the open standard (802.3ad), so it works across vendors",
    "active + passive forms a bundle, but passive + passive does not",
    "Speed, duplex, native VLAN and allowed VLANs must match on every member port"
   ],
   "g": [
    "EtherChannel",
    "LACP",
    "Switching"
   ]
  },
  {
   "d": "2026-12-07",
   "n": "Lab 197",
   "t": "Switching Lab: EtherChannel with LACP",
   "s": "Four physical links between S-1 and S-2, but STP would block three of them. So I bundled them into one logical Port-Channel with LACP.",
   "l": [],
   "g": [
    "EtherChannel",
    "LACP",
    "CiscoPacketTracer"
   ]
  },
  {
   "d": "2026-12-07",
   "n": "Lab 196",
   "t": "7 VLANs does not have to mean 7 spanning trees.",
   "s": "I started studying MST (Multiple Spanning Tree, 802.1s) and designed a lab around it.",
   "l": [],
   "g": [
    "STP",
    "MST",
    "SpanningTree"
   ]
  },
  {
   "d": "2026-12-05",
   "n": "Lab 195",
   "t": "One network, two root bridges. Here is how PVST+ makes both links useful.",
   "s": "Lab 7 of my STP series is done: per-VLAN root bridges.",
   "l": [
    "PVST+ runs one spanning tree per VLAN, so each VLAN can have its own root",
    "Priority = base + VLAN ID (24576 for primary, 28672 for secondary)",
    "Each root is the backup root of the other",
    "Place the root on purpose, don't leave it to the lowest MAC address"
   ],
   "g": [
    "STP",
    "PVST",
    "VLAN"
   ]
  },
  {
   "d": "2026-12-05",
   "n": "Lab 193",
   "t": "What does STP do when everything is a tie?",
   "s": "Lab 5 of my STP series is done: tie-breaker by MAC address.",
   "l": [
    "Cost is checked first",
    "Then the sender Bridge ID, where the lowest wins",
    "One blocked port is enough to break the loop",
    "In real networks, don't leave the decision to MAC addresses. Set the root bridge and priorities on purpose."
   ],
   "g": [
    "STP",
    "SpanningTree",
    "Switching"
   ]
  },
  {
   "d": "2026-12-05",
   "n": "Lab 194",
   "t": "Two trunks, but only one was working. Here is how I fixed it with STP.",
   "s": "Lab 6 of my STP series is done: path customization with per-VLAN cost.",
   "l": [
    "PVST+ runs one STP instance per VLAN, so each VLAN can take a different path",
    "Apply the cost on the non-root switch, on the port that receives the root's BPDUs",
    "Each VLAN still has only one forwarding path, so there is still no loop",
    "A cost change causes a short STP transition for that VLAN, so plan it"
   ],
   "g": [
    "STP",
    "VLAN",
    "Switching"
   ]
  },
  {
   "d": "2026-12-05",
   "n": "Lab 192",
   "t": "Can you tell STP which link to use? Yes, with one number.",
   "s": "Lab 4 of my STP series is done: path selection through cost.",
   "l": [
    "Lowest root path cost wins first",
    "spanning-tree cost lets you choose the active link",
    "A root port change causes an STP transition, so do it in a maintenance window"
   ],
   "g": [
    "STP",
    "SpanningTree",
    "Switching"
   ]
  },
  {
   "d": "2026-12-03",
   "n": "Lab 191",
   "t": "The STP failure that the switch could not see",
   "s": "Lab 3 of my switching series is done: STP indirect link failure.",
   "l": [
    "Indirect failures are silent",
    "Real networks use Rapid PVST+, BackboneFast and EtherChannel to avoid this"
   ],
   "g": [
    "STP",
    "SpanningTree",
    "Switching"
   ]
  },
  {
   "d": "2026-12-03",
   "n": "Lab 190",
   "t": "What really happens when a link goes down in an STP network?",
   "s": "My switching series is done. I tested STP failover and failback on a 3-switch triangle.",
   "l": [
    "STP gives automatic backup, but not instant backup",
    "Each topology change costs roughly 30 seconds in classic 802.1D",
    "Failback also causes a convergence delay",
    "That is why modern networks use Rapid PVST+ and PortFast"
   ],
   "g": [
    "STP",
    "SpanningTree",
    "Switching"
   ]
  },
  {
   "d": "2026-12-03",
   "n": "Lab 189",
   "t": "Switching Series Begins: Spanning Tree Protocol (STP) in Action",
   "s": "I'm starting the switching part of my networking journey. This lab is all about how STP really works.",
   "l": [
    "A physical loop is fine, but a logical loop is not",
    "The CAM table shows the exact path a frame takes",
    "A blocked port stays silent for user traffic",
    "Redundancy is kept, so if an active link fails the standby link can take over"
   ],
   "g": [
    "STP",
    "SpanningTree",
    "Switching"
   ]
  },
  {
   "d": "2026-12-03",
   "n": "Lab 186",
   "t": "Switching series: Inter-VLAN routing with SVIs (no router!)",
   "s": "Both need an external router. This time, the multilayer switch does the routing itself using SVIs (Switch Virtual Interfaces).",
   "l": [
    "SVI = a VLAN's gateway living inside the switch",
    "An SVI needs an existing VLAN with at least one active port to come up",
    "No extra cable, no trunk, no hairpin",
    "This is how real campus networks route between VLANs"
   ],
   "g": [
    "Switching",
    "SVI",
    "InterVLAN"
   ]
  },
  {
   "d": "2026-12-02",
   "n": "Lab 188",
   "t": "Switching series: VTP (VLAN Trunking Protocol)",
   "s": "Creating the same VLANs by hand on every switch is slow and easy to get wrong. VTP fixes that: create the VLAN once, and the other switches learn it.",
   "l": [
    "Domain name and password must match on every switch",
    "Server creates, client learns, transparent ignores but forwards",
    "Highest revision number wins, which is why adding a switch needs care",
    "A VLAN has to exist on the switch connected to the router, or its traffic never gets there"
   ],
   "g": [
    "VTP",
    "VLAN",
    "Switching"
   ]
  },
  {
   "d": "2026-12-02",
   "n": "Lab 187",
   "t": "Switching series: SVI + a core router",
   "s": "Lab 4 routed between VLANs inside a multilayer switch. But real networks also need to reach beyond the switch. So I added a core router and let the two talk to each other.",
   "l": [
    "SVI = gateway for a VLAN. Routed port = link to another Layer 3 device",
    "no switchport turns a switch port into a router port",
    "D in the routing table = EIGRP (administrative distance 90)",
    "Access layer on the switch, core above it: that's hierarchy"
   ],
   "g": [
    "Switching",
    "SVI",
    "EIGRP"
   ]
  },
  {
   "d": "2026-12-01",
   "n": "Lab 185",
   "t": "Switching series : Router-on-a-Stick",
   "s": "In my last lab, the router needed one physical port per VLAN. Ten VLANs would mean ten router ports and ten switch ports. That doesn't scale.",
   "l": [
    "Subinterface number is only a label. The encapsulation line sets the VLAN",
    "Encapsulation first, IP address second",
    "An ACL on the router only affects traffic that crosses the router",
    "One link shared by all VLANs is the trade-off. That's why SVIs exist"
   ],
   "g": [
    "Switching",
    "VLAN",
    "RouterOnAStick"
   ]
  },
  {
   "d": "2026-11-26",
   "n": "Lab 184",
   "t": "Switching series, Inter-VLAN routing",
   "s": "VLANs split a network into separate broadcast domains. That's great for organisation and security, but PCs in different VLANs can't talk to each other until a Layer 3 device steps in.",
   "l": [
    "VLAN = broadcast domain, and routing is what joins them",
    "Router interface = default gateway for each VLAN",
    "Connected routes are enough when the router touches every VLAN",
    "This method burns one router port and one switch port per VLAN, so it doesn't scale"
   ],
   "g": [
    "Switching",
    "VLAN",
    "InterVLAN"
   ]
  },
  {
   "d": "2026-11-25",
   "n": "Lab 182",
   "t": "802.1Q trunking and the native VLAN mismatch",
   "s": "After routing, NAT and ACLs, I'm moving to Layer 2. First stop: a trunk between two switches.",
   "l": [
    "A 3560 needs the encapsulation set before trunk mode (it supports both ISL and 802.1Q)",
    "Dynamic auto on both sides never forms a trunk",
    "nonegotiate removes DTP from the equation",
    "The native VLAN carries untagged frames, so it must match on both ends"
   ],
   "g": [
    "Switching",
    "VLAN",
    "Trunking"
   ]
  },
  {
   "d": "2026-11-25",
   "n": "Lab 181",
   "t": "PAT (NAT Overload): a whole LAN behind ONE public address",
   "s": "Static NAT needs one public address per host. Dynamic NAT runs out when the pool does. PAT fixes both: many private hosts share one public address, and the router tells their sessions apart by port number.",
   "l": [
    "Overload = PAT",
    "Port numbers are what make one address enough",
    "The ACL decides who is translated, from one host to the whole LAN",
    "Always remove the old ACL line before narrowing a rule"
   ],
   "g": [
    "NAT",
    "PAT",
    "NATOverload"
   ]
  },
  {
   "d": "2026-11-25",
   "n": "Lab 180",
   "t": "Dynamic NAT: one pool of public addresses for a whole LAN",
   "s": "Static NAT maps one host to one fixed public address.",
   "l": [
    "In NAT, the ACL selects hosts, it doesn't block them",
    "Entries are created by traffic and expire when idle",
    "The pool is a limit: only 10 hosts can be translated at once",
    "That limit is exactly why PAT (overload) exists"
   ],
   "g": [
    "NAT",
    "DynamicNAT",
    "CiscoPacketTracer"
   ]
  },
  {
   "d": "2026-11-25",
   "n": "Lab 179",
   "t": "Static NAT: How a private PC shows up as a public address",
   "s": "Private addresses can't travel on the Internet. NAT fixes that at the router, so I built Static NAT in Packet Tracer and checked it from both sides.",
   "l": [
    "Static NAT is a fixed one-to-one mapping",
    "You must mark one interface inside and the other outside",
    "Static entries never expire, which is perfect for servers",
    "Debug output is the best proof of what NAT is really doing"
   ],
   "g": [
    "NAT",
    "StaticNAT",
    "CiscoPacketTracer"
   ]
  },
  {
   "d": "2026-11-23",
   "n": "Lab 178",
   "t": "IP stays the same. MAC changes at every hop.",
   "s": "Today I practiced one of the most important networking concepts in Packet Tracer Simulation Mode: what really happens when PC0 pings PC2 across a router.",
   "l": [
    "IP = end-to-end (Layer 3)",
    "MAC = hop-by-hop (Layer 2)",
    "Switch learns from the source MAC and forwards by the destination MAC",
    "Unknown unicast and broadcast frames are flooded"
   ],
   "g": [
    "ARP",
    "MACAddress",
    "Layer2"
   ]
  },
  {
   "d": "2026-11-23",
   "n": "Lab 177",
   "t": "What really happens before your first ping leaves the PC?",
   "s": "You type ping. But the PC can't send anything yet, because it knows the other PC's IP but not its MAC address. So I traced the whole process in Packet Tracer Simulation mode, one frame at a time.",
   "l": [
    "ARP request = broadcast, ARP reply = unicast",
    "Switches learn from the source MAC of every frame",
    "Routers are the boundary of a broadcast domain",
    "Same subnet: ARP for the destination. Different subnet: ARP for the gateway"
   ],
   "g": [
    "ARP",
    "CiscoPacketTracer",
    "Switching"
   ]
  },
  {
   "d": "2026-11-21",
   "n": "Lab 176",
   "t": "ACL Series, Named Extended ACL. Only one PC may use the web server.",
   "s": "Standard ACLs only look at the source. This time I used an Extended ACL, which checks source, destination, protocol and port. That means I can control one service on one server.",
   "l": [
    "Extended ACL goes close to the source, Standard ACL close to the destination",
    "ACLs are read top to bottom, and the first match wins",
    "Named ACLs let you insert, delete and replace lines by number",
    "show access-lists counters show which line handled which traffic"
   ],
   "g": [
    "CiscoACL",
    "ExtendedACL",
    "NamedACL"
   ]
  },
  {
   "d": "2026-11-20",
   "n": "Lab 175",
   "t": "ACL Series, Lab 4: Named Extended ACL. Only one PC may open the web server.",
   "s": "Standard ACLs only look at the source. This time I used an Extended ACL, which checks source, destination, protocol and port. That means I can control one service on one server.",
   "l": [
    "Extended ACL goes close to the source, Standard ACL goes close to the destination",
    "Named ACLs use sequence numbers, so editing is easy",
    "Specific permit first, then the denies, and permit ip any any at the end",
    "show access-lists counters showed exactly which line handled which traffic"
   ],
   "g": [
    "CiscoACL",
    "ExtendedACL",
    "NamedACL"
   ]
  },
  {
   "d": "2026-11-20",
   "n": "Lab 174",
   "t": "ACL Series, Lab 3: Who is allowed to log in to my router?",
   "s": "Labs 1 aur 2 mein traffic filter kiya tha jo router ke through guzarta hai.",
   "l": [
    "VTY lines par access-class lagta hai, interface par access-group",
    "VTY ACL normal traffic ko affect nahi karta",
    "show access-lists ke hit counters proof dete hain",
    "Real network mein Telnet ki jagah SSH use karo, ACL wahi rahegi"
   ],
   "g": [
    "CiscoACL",
    "StandardACL",
    "Telnet"
   ]
  },
  {
   "d": "2026-11-19",
   "n": "Lab 173",
   "t": "ACL Series, Lab 2: Block one host, leave everyone else alone",
   "s": "Lab 1 mein maine sirf ek host allow kiya tha. Is baar ulta: LAN 1 ke ek PC ko LAN 2 se block karna tha.",
   "l": [
    "Standard ACL destination ke paas lagao",
    "permit any zaroori hai, warna implicit deny sab ko rok deta hai",
    "Unreachable message ka source batata hai ke packet kis router par drop hua"
   ],
   "g": [
    "CiscoACL",
    "StandardACL",
    "NetworkSecurity"
   ]
  },
  {
   "d": "2026-11-19",
   "n": "Lab 172",
   "t": "Access Control Lists (ACL). Standard ACL",
   "s": "After finishing routing protocols, I'm starting ACLs, the part of networking that decides who gets in and who doesn't.",
   "l": [
    "Standard ACL goes close to the destination",
    "ACLs also block the reply traffic, not just the request",
    "Implicit deny any is always there"
   ],
   "g": [
    "CiscoACL",
    "StandardACL",
    "AccessControlList"
   ]
  },
  {
   "d": "2026-11-15",
   "n": "Lab 171",
   "t": "BGP Path Selection using AS-PATH Prepending",
   "s": "What if you could make one path look longer so BGP avoids it?",
   "l": [
    "set as-path 60 fails because the prepend keyword is required",
    "!H in traceroute is expected with Null0 static routes",
    "Real networks should prepend their own AS (e.g. 10 10 10), not foreign ASNs"
   ],
   "g": [
    "BGP",
    "ASPATH",
    "RouteMap"
   ]
  },
  {
   "d": "2026-11-15",
   "n": "Lab 170",
   "t": "BGP Path Selection using MED & Route-Maps",
   "s": "What if you could tell another AS which door to use for each of your networks?",
   "l": [],
   "g": [
    "BGP",
    "MED",
    "RouteMap"
   ]
  },
  {
   "d": "2026-11-14",
   "n": "Lab 169",
   "t": "BGP Local Preference, Steering an Entire AS with One Command",
   "s": "In my 4-router BGP lab (AS 10 × AS 20), Router 3 had two identical IBGP paths to 192.168.1.x/24. How do you tell the whole AS which exit to prefer?",
   "l": [
    "Local Preference = AS-wide. Weight = one router",
    "It controls how your AS exits. AS-Path prepending and MED influence how others enter",
    "It is never sent over EBGP",
    "For targeted control, use a route-map instead of bgp default local-preference"
   ],
   "g": [
    "BGP",
    "LocalPreference",
    "BGPAttributes"
   ]
  },
  {
   "d": "2026-11-14",
   "n": "Lab 183",
   "t": "Filtering OSPF Routes with a Distribute-List (Odd vs Even Networks)",
   "s": "What if you could allow only odd-numbered networks into your routing table with a single ACL line?",
   "l": [
    "A distribute-list filters the routing table, not the OSPF database",
    "The filter is local, so other routers still receive everything",
    "Only one inbound list per OSPF process, and the second replaced the first",
    "ACLs end with an implicit deny"
   ],
   "g": [
    "OSPF",
    "DistributeList",
    "RouteFiltering"
   ]
  },
  {
   "d": "2026-11-05",
   "n": "Lab 168",
   "t": "How Does BGP Choose Between Two Identical Paths? (Router ID vs Weight)",
   "s": "In my 4-router BGP lab (AS 10 × AS 20), Router 3 received 192.168.1.x/24 from two IBGP peers with the same Weight, LocPrf, AS-Path, MED and OSPF cost. Which path wins?",
   "l": [
    "Router ID is the last tie-breaker, so don't use it to steer traffic",
    "Changing a Router ID resets every BGP session",
    "Weight is local, Cisco-proprietary and highest wins",
    "EBGP beats IBGP: R2 [20/0] vs R3 [200/0]"
   ],
   "g": [
    "BGP",
    "BGPPathSelection",
    "RouterID"
   ]
  },
  {
   "d": "2026-11-03",
   "n": "Lab 166",
   "t": "Why a BGP Route Can Be Valid but Still Unusable (NEXT_HOP Problem)",
   "s": "In my 4-router BGP lab (AS 10 × AS 20), Router 3 had 192.168.1.x/24 in its BGP table, but it was never installed.",
   "l": [
    "NEXT_HOP is a mandatory attribute: if it's unreachable, the path is unusable",
    "next-hop-self scales better than static routes",
    "Only NEXT_HOP changed. AS-Path, LocPrf, MED and Weight stayed the same"
   ],
   "g": [
    "BGP",
    "BGPAttributes",
    "NextHop"
   ]
  },
  {
   "d": "2026-11-02",
   "n": "Lab 165",
   "t": "IBGP + OSPF — Who Wins When Two Protocols Know the Same Route?",
   "s": "I ran IBGP and OSPF together in AS 100 and watched BGP lose its own route.",
   "l": [
    "Lowest AD wins: EBGP 20 < OSPF 110 < IBGP 200",
    "[110/2] = AD / cost, [200/0] = AD / MED",
    "AD is locally significant. I changed it on R1 only",
    "In real networks the IGP carries internal routes and IBGP carries external ones"
   ],
   "g": [
    "BGP",
    "IBGP",
    "OSPF"
   ]
  },
  {
   "d": "2026-11-01",
   "n": "Lab 164",
   "t": "IBGP (Internal BGP) — Same AS, Different Behavior!",
   "s": "After my EBGP lab, today I built the other half of BGP: IBGP",
   "l": [
    "An IBGP route is trusted less than EBGP (200 vs 20), so the IGP wins inside the AS",
    "No ASN is prepended inside an AS, so the AS-Path stays blank",
    "IBGP split horizon is why big networks need route reflectors or a full mesh"
   ],
   "g": [
    "BGP",
    "IBGP",
    "EBGP"
   ]
  },
  {
   "d": "2026-11-01",
   "n": "Lab 163",
   "t": "EBGP (External BGP) — Connecting Two Autonomous Systems",
   "s": "Today I moved from IGPs to the protocol that runs the Internet: BGP",
   "l": [
    "The BGP network command needs an exact match in the routing table",
    "AS-Path is how BGP prevents loops",
    "Weight 32768 means the route is locally originated"
   ],
   "g": [
    "BGP",
    "EBGP",
    "RoutingProtocols"
   ]
  },
  {
   "d": "2026-10-31",
   "n": "Lab 162",
   "t": "OSPF Lab: What if a \"stub\" area needs an ASBR?",
   "s": "Stub areas block external routes, but they can't have an ASBR. So what do you do? You use an NSSA (Not-So-Stubby Area). I built one with 3 routers",
   "l": [
    "NSSA = stub area + ASBR allowed.",
    "Inside the NSSA: N2 routes. After translation: E2.",
    "area 1 nssa no-summary on the ABR keeps the table tiny.",
    "Check both the database and the routing table to prove it."
   ],
   "g": [
    "OSPF",
    "NSSA",
    "LSA"
   ]
  },
  {
   "d": "2026-10-31",
   "n": "Lab 161",
   "t": "EIGRP Lab: What does eigrp stub connected actually change?",
   "s": "I tested it on a 3-router hub-and-spoke lab and used the hub's routing table as proof",
   "l": [
    "A stub tells the hub not to send queries, so the query scope is smaller and convergence is faster.",
    "Default eigrp stub advertises connected + summary; add static or redistributed if you need more.",
    "A stub limits what it advertises, not what it learns.",
    "Check the trade-off: anything the stub doesn't advertise becomes unreachable elsewhere."
   ],
   "g": [
    "EIGRP",
    "StubRouting",
    "HubAndSpoke"
   ]
  },
  {
   "d": "2026-10-26",
   "n": "Lab 160",
   "t": "I tried to configure \"plain-text authentication\" on EIGRP. Here's what the router told me.",
   "s": "On RIPv2 and OSPF you can pick plain text.",
   "l": [
    "You need both mode md5 and key-chain <name>",
    "Always verify with show running-config",
    "A neighbor that stays up after you \"enable\" authentication is a red flag"
   ],
   "g": [
    "EIGRP",
    "NetworkSecurity",
    "Troubleshooting"
   ]
  },
  {
   "d": "2026-10-26",
   "n": "Lab 159",
   "t": "EIGRP Lab: One route instead of four.",
   "s": "Big routing tables slow networks down. So I tested manual route summarization on three routers",
   "l": [
    "Summary commands are configured per interface",
    "EIGRP adds a Null0 route automatically to prevent loops",
    "The summary must cover every network you want to hide",
    "Summaries also reduce update traffic and limit EIGRP query scope"
   ],
   "g": [
    "EIGRP",
    "RouteSummarization",
    "Subnetting"
   ]
  },
  {
   "d": "2026-10-26",
   "n": "Lab 158",
   "t": "EIGRP Lab: What happens when you redistribute RIP and static routes into EIGRP?",
   "s": "I built a 3-router lab in Packet Tracer and let Router2 (the ASBR) inject RIPv2 and static routes into EIGRP AS 1. Then I changed the seed metric to see how the routing table reacts",
   "l": [
    "Redistributed routes show as D EX with AD 170 (internal routes are AD 90)",
    "The seed metric has 5 fields, but only bandwidth and delay matter",
    "A bigger bandwidth value means a lower metric, which means higher priority",
    "Use route-maps and tags in real networks to avoid loops"
   ],
   "g": [
    "EIGRP",
    "Redistribution",
    "Routing"
   ]
  },
  {
   "d": "2026-10-26",
   "n": "Lab 157",
   "t": "What happens if a fake router joins your network?",
   "s": "By default, EIGRP trusts any router in the same AS. A rogue router can send fake routes and break your network.",
   "l": [],
   "g": [
    "EIGRP",
    "NetworkSecurity",
    "Routing"
   ]
  },
  {
   "d": "2026-10-20",
   "n": "Lab 156",
   "t": "Ever wondered where [90/2172416] comes from?",
   "s": "show ip route on R1: D 192.168.2.x/24 [90/2172416]. An exact match.",
   "l": [],
   "g": [
    "EIGRP",
    "Routing",
    "Metric"
   ]
  },
  {
   "d": "2026-10-20",
   "n": "Lab 155",
   "t": "EIGRP Lab: Securing Routing with MD5 Authentication",
   "s": "By default, any router in the same EIGRP AS can form a neighbor relationship and inject routes. So I secured the link with MD5 authentication",
   "l": [],
   "g": [
    "EIGRP",
    "NetworkSecurity",
    "MD5"
   ]
  },
  {
   "d": "2026-05-11",
   "n": "Lab 102",
   "t": "Automated an Entire Enterprise Network with Python & Netmiko — Zero Manual CLI. Here's How I Did It.",
   "s": "Just completed a full Network Automation project that combines enterprise networking with Python scripting. Instead of manually typing CLI commands into 6 devices, I wrote a single Python script using Netmiko that configured…",
   "l": [],
   "g": [
    "Netmiko",
    "OSPF",
    "DHCP"
   ]
  }
 ]
};
