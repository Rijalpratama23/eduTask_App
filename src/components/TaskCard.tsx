// src/components/TaskCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export interface Task {
  id: string;
  title: string;
  description?: string;
  date?: string; // format ISO date string (optional)
}

interface Props {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: () => void;
  onSave?: (task: Task) => void;
  hideSaveButton?: boolean;
  onPress?: () => void; // 👈 Tambahkan baris ini
}

const TaskCard: React.FC<Props> = ({
  task,
  onDelete,
  onEdit,
  onSave,
  hideSaveButton,
  onPress,
}) => {
  const taskDate = task.date ? new Date(task.date) : null;

  const time = taskDate
    ? taskDate.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—';

  const date = taskDate
    ? taskDate.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : 'Invalid Date';

  return (
     <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={styles.card}>
        <View style={styles.leftContent}>
          <Text style={styles.title}>{task.title}</Text>

          <View style={styles.infoRow}>
            <Icon name="time-outline" size={16} color="#000" />
            <Text style={styles.infoText}>{time}</Text>
          </View>

          <View style={styles.infoRow}>
            <Icon name="calendar-outline" size={16} color="#000" />
            <Text style={styles.infoText}>{date}</Text>
          </View>
        </View>

        <View style={styles.rightIcons}>
          {/* Save button (opsional) */}
          {!hideSaveButton && onSave && (
            <TouchableOpacity
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              onPress={() => onSave(task)}
              style={styles.iconBtn}
            >
              <Icon name="bookmark-outline" size={22} color="#007BFF" />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            onPress={onEdit}
            style={styles.iconBtn}
          >
            <Icon name="pencil-outline" size={22} color="green" />
          </TouchableOpacity>

          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            onPress={() => onDelete(task.id)}
            style={styles.iconBtn}
          >
            <Icon name="trash-outline" size={22} color="red" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007BFF',
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },
  leftContent: { flex: 1 },
  title: { fontSize: 17, fontWeight: 'bold', color: '#000', marginBottom: 6 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  infoText: { fontSize: 14, color: '#000', marginLeft: 6 },
  rightIcons: { flexDirection: 'row', alignItems: 'center', marginLeft: 12 },
  iconBtn: { marginLeft: 10 }, // spacing antar ikon
});

export default TaskCard;
