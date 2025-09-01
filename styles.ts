import { StyleSheet, Platform, StatusBar } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    marginHorizontal: 24,
  },
  logoText: {
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  logoBold: {
    color: '#222',
    fontWeight: 'bold',
  },
  logoHighlight: {
    color: '#22c55e',
    fontWeight: 'bold',
  },
  settingsIcon: {
    marginLeft: 8,
  },
  underline: {
    height: 4,
    width: 60,
    backgroundColor: '#22c55e',
    borderRadius: 2,
    marginLeft: 24,
    marginTop: 2,
    marginBottom: 16,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  tabActive: {
    backgroundColor: '#22c55e',
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 24,
    marginRight: 12,
  },
  tabActiveText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  tabInactive: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 24,
  },
  tabInactiveText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#222',
    fontSize: 15,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    backgroundColor: '#22c55e',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  card: {
    padding: 32,
    borderRadius: 16,
    backgroundColor: '#dbeafe',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  subtitle: {
    marginTop: 8,
    color: '#374151',
  },
});
