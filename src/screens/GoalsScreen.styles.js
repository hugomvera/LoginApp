import { StyleSheet } from 'react-native';

const PURPLE = '#6D28D9';
const LIGHT_PURPLE = '#F3EAFE';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // Header
  header: {
    paddingTop: 10,
    paddingHorizontal: 8,
    paddingBottom: 20,
  },

  headerTitle: {
    color: '#171717',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 24,
  },

  // Progress bar
  progressTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 4,
  },

  progressSegment: {
    flex: 1,
    height: 3,
    borderRadius: 5,
    backgroundColor: '#D9D9DE',
  },

  progressSegmentSmall: {
    width: 14,
    height: 3,
    borderRadius: 5,
    backgroundColor: '#D9D9DE',
  },

  progressComplete: {
    backgroundColor: PURPLE,
  },

  progressCurrent: {
    backgroundColor: '#A78BFA',
  },

  // Main content
  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 8,
    paddingTop: 6,
    paddingBottom: 24,
  },

  heading: {
    color: '#111111',
    fontSize: 17,
    lineHeight: 25,
    fontWeight: '700',
    marginBottom: 30,
  },

  instructionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  instruction: {
    color: '#777780',
    fontSize: 12,
    flex: 1,
  },

  selectionCount: {
    color: PURPLE,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 8,
  },

  // Goal cards
  goalList: {
    gap: 7,
  },

  goalCard: {
    minHeight: 53,
    backgroundColor: '#F7F7F8',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },

  goalCardSelected: {
    backgroundColor: LIGHT_PURPLE,
    borderColor: '#C4B5FD',
  },

  goalCardPressed: {
    opacity: 0.78,
  },

  goalCardDisabled: {
    backgroundColor: '#F0F0F0',
    borderColor: 'transparent',
    opacity: 0.5,
  },

  goalTextContainer: {
    flex: 1,
    paddingRight: 12,
  },

  goalText: {
    color: '#171717',
    fontSize: 13,
    fontWeight: '600',
  },

  goalTextSelected: {
    color: '#5521A8',
  },

  goalDescription: {
    color: '#777780',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 3,
  },

  goalTextDisabled: {
    color: '#999999',
  },

  // Weight goal radio buttons
  radioButton: {
    width: 20,
    height: 20,
    borderWidth: 1.7,
    borderColor: '#85858B',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  radioButtonSelected: {
    borderColor: PURPLE,
    borderWidth: 2,
  },

  radioButtonDisabled: {
    borderColor: '#BBBBBB',
    backgroundColor: '#E5E5E5',
  },

  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: PURPLE,
  },

  // Other goal checkboxes
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.7,
    borderColor: '#85858B',
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  checkboxSelected: {
    backgroundColor: PURPLE,
    borderColor: PURPLE,
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '800',
  },

  // Footer
  footer: {
    minHeight: 62,
    borderTopWidth: 1,
    borderTopColor: '#EEEEF0',
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0EAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  backArrow: {
    color: PURPLE,
    fontSize: 30,
    lineHeight: 34,
    marginTop: -3,
  },

  nextButton: {
    flex: 1,
    height: 46,
    borderRadius: 24,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  buttonPressed: {
    opacity: 0.82,
  },
});

export default styles;
